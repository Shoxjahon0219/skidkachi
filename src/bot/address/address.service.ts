import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { InjectBot } from "nestjs-telegraf";
import { Context, Markup, Telegraf } from "telegraf";
import { Bot } from "../models/bot.model";
import { BOT_NAME } from "../../app.constants";
import { Address } from "../models/address.model";

@Injectable()
export class AddressService {
  constructor(
    @InjectModel(Bot) private readonly botModel: typeof Bot,
    @InjectModel(Address) private readonly addressModel: typeof Address,
    @InjectBot(BOT_NAME) private readonly bot: Telegraf<Context>
  ) {}

  async addressMenu(ctx: Context, menuText = "Manzillar menyusi") {
    try {
      await ctx.replyWithHTML(menuText, {
        ...Markup.keyboard([
          ["Mening manzillarim", "Yangi manzil qo'shish"],
          ["Asosiy menyuga qaytish"],
        ]).resize(),
      });
    } catch (error) {
      console.log(error);
    }
  }

  async addNewAddress(ctx: Context) {
    try {
      const user_id = ctx.from?.id;
      const user = await this.botModel.findByPk(user_id);

      if (!user) {
        await ctx.replyWithHTML("/start", {
          ...Markup.keyboard([["/start"]]).resize(),
        });
      }

      await this.addressModel.create({ user_id, last_state: "name" });

      await ctx.replyWithHTML("Yangi manzil nomini kiriting:", {
        ...Markup.removeKeyboard(),
      });
    } catch (error) {
      console.log(error);
    }
  }

  async showLocation(ctx: Context) {
    try {
      const contextAction = ctx.callbackQuery!["data"];
      const contextMessage = ctx.callbackQuery!["message"];
      const address_id = contextAction.split("_")[1];
      const address = await this.addressModel.findOne({
        where: { id: address_id },
      });

      await ctx.replyWithLocation(
        Number(address?.location.split("|")[0]),
        Number(address?.location.split("|")[1])
      );

      await ctx.deleteMessage(contextMessage?.message_id);
    } catch (error) {
      console.log(error);
    }
  }

  async delLocation(ctx: Context) {
    try {
      const contextAction = ctx.callbackQuery!["data"];

      const address_id = contextAction.split("_")[1];
      await this.addressModel.destroy({ where: { id: address_id } });

      await ctx.editMessageText("Manzil ochirildi");
    } catch (error) {
      console.log(error);
    }
  }

  async showAddresses(ctx: Context) {
    try {
      const user_id = ctx.from?.id;
      const user = await this.botModel.findByPk(user_id);

      if (!user) {
        await ctx.replyWithHTML("/start", {
          ...Markup.keyboard([["/start"]]).resize(),
        });
      }

      const addresses = await this.addressModel.findAll({
        where: { user_id, last_state: "finish" },
      });

      if (!addresses.length) {
        await ctx.replyWithHTML("Sizda manzil qoshilmagan");
      }

      addresses.forEach(async (address) => {
        await ctx.replyWithHTML(
          `<b>Manzil nomi:</b> ${address.name}\n<b>Manzil nomi:</b> ${address.address}\n`,
          {
            reply_markup: {
              inline_keyboard: [
                [
                  {
                    text: "Lokatsiyani ko'rish",
                    callback_data: `loc_${address.id}`,
                  },
                  {
                    text: "Lokatsiyani o'chirish",
                    callback_data: `del_${address.id}`,
                  },
                ],
              ],
            },
          }
        );
      });
    } catch (error) {
      console.log(error);
    }
  }
}
