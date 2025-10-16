import {
  Action,
  Command,
  Ctx,
  Hears,
  On,
  Phone,
  Start,
  Update,
} from "nestjs-telegraf";
import { BotService } from "./bot.service";
import { Context, Markup } from "telegraf";
import { UseFilters, UseGuards } from "@nestjs/common";
import { TelegrafExceptionFilter } from "../common/filters/telegraf.exception.filter";
import { AdminGuard } from "../common/guards/admin.guard";

@Update()
export class BotUpdate {
  constructor(private readonly botService: BotService) {}

  @UseFilters(TelegrafExceptionFilter)
  @UseGuards(AdminGuard)
  @Command("admin")
  async onAdminCommand(@Ctx() ctx: Context) {
    await this.botService.mainMenu(ctx, "Xush kelibsiz, ADMIN🤣");
  }

  @Start()
  async start(@Ctx() ctx: Context) {
    await this.botService.start(ctx);
  }
  @On("contact")
  async onContact(@Ctx() ctx: Context) {
    await this.botService.onContact(ctx);
  }

  @Command("stop")
  async onStop(@Ctx() ctx: Context) {
    await this.botService.onStop(ctx);
  }

  @Hears("Asosiy menyuga qaytish")
  async mainMenu(@Ctx() ctx: Context) {
    await this.botService.mainMenu(ctx);
  }

  @On("location")
  async onLocation(@Ctx() ctx: Context) {
    await this.botService.onLocation(ctx);
  }

  @On("text")
  async onText(@Ctx() ctx: Context) {
    await this.botService.onText(ctx);
  }

  // @On("photo")
  // async onPhoto(@Ctx() ctx: Context) {
  //   if ("photo" in ctx.message!) {
  //     console.log(ctx.message.photo);
  //     await ctx.replyWithPhoto(
  //       ctx.message.photo[ctx.message.photo.length - 1].file_id
  //     );
  //   }
  // }

  // @On("video")
  // async onVideo(@Ctx() ctx: Context) {
  //   if ("video" in ctx.message!) {
  //     console.log(ctx.message.video);
  //     await ctx.reply(ctx.message.video.file_name!);
  //     await ctx.reply(String(ctx.message.video.duration!));
  //   }
  // }

  // @On("sticker")
  // async onSticker(@Ctx() ctx: Context) {
  //   if ("sticker" in ctx.message!) {
  //     console.log(ctx.message.sticker);
  //     await ctx.reply("🤡");
  //   }
  // }

  // @On("animation")
  // async onAnimation(@Ctx() ctx: Context) {
  //   if ("animation" in ctx.message!) {
  //     console.log(ctx.message.animation);
  //     await ctx.reply(ctx.message.animation.mime_type!);
  //   }
  // }

  // @On("voice")
  // async onVoice(@Ctx() ctx: Context) {
  //   if ("voice" in ctx.message!) {
  //     console.log(ctx.message.voice);
  //     await ctx.replyWithVoice(ctx.message.voice.file_id!);
  //   }
  // }

  //     await ctx.reply(ctx.message.contact.phone_number);
  //     await ctx.reply(String(ctx.message.contact.user_id));
  //     await ctx.reply(String(ctx.message.contact.first_name));
  //   }
  // }

  // @Hears("hi")
  // async hearsHi(@Ctx() ctx: Context) {
  //   await ctx.replyWithHTML("<b>Hey there</b>");
  // }

  // @Command("help")
  // async helpCommand(@Ctx() ctx: Context) {
  //   await ctx.replyWithHTML("<b>Ertaga erdam beraman</b>");
  // }

  // @Hears("Olti")
  // async hearsOlti(@Ctx() ctx: Context) {
  //   await ctx.replyWithHTML("<b>Olti there</b>");
  // }

  // @Command("main")
  // async onMain(@Ctx() ctx: Context) {
  //   await ctx.replyWithHTML("<b>Productni tanlang:</b>", {
  //     parse_mode: "HTML",

  //     ...Markup.keyboard([
  //       ["Bir", "Ikki", "Uch"],
  //       ["To'rt", "Besh"],
  //       ["Olti"],
  //       [Markup.button.contactRequest("Telefon raqamingni yubor")],
  //       [Markup.button.locationRequest("Locationingni yuboring")],
  //     ])
  //       .resize()
  //       .oneTime(),
  //   });
  // }

  // @Action(/^product_\d+/)
  // async selectAnyProduct(@Ctx() ctx: Context) {
  //   if ("data" in ctx.callbackQuery!) {
  //     const data = ctx.callbackQuery.data;
  //     const productId = data.split("_")[1];
  //     await ctx.replyWithHTML(`<b>${productId} bosildi</b>`);
  //   }
  // }

  // @Command("inline")
  // async inlineKeyboard(@Ctx() ctx: Context) {
  //   const keyboards = [
  //     [
  //       {
  //         text: "Product1",
  //         callback_data: "product_1",
  //       },
  //       {
  //         text: "Product2",
  //         callback_data: "product_2",
  //       },
  //       {
  //         text: "Product3",
  //         callback_data: "product_3",
  //       },
  //     ],

  //     [
  //       {
  //         text: "Product4",
  //         callback_data: "product_4",
  //       },
  //       {
  //         text: "Product5",
  //         callback_data: "product_5",
  //       },
  //     ],
  //     [
  //       {
  //         text: "Product6",
  //         callback_data: "product_6",
  //       },
  //     ],
  //   ];
  //   await ctx.replyWithHTML("<b>Productni tanlang:</b>", {
  //     parse_mode: "HTML",

  //     reply_markup: { inline_keyboard: keyboards },
  //   });
  // }

  // @On("text")
  // async onText(@Ctx() ctx: Context) {
  //   console.log(ctx);
  //   if ("text" in ctx.message!) {
  //     if (ctx.message.text == "hello") {
  //       await ctx.replyWithHTML("<b>Salom</b>");
  //     } else {
  //       await ctx.reply(ctx.message.text);
  //     }
  //   }
  // }

  // @On("message")
  // async onMessage(@Ctx() ctx: Context) {
  //   console.log(ctx.botInfo);
  //   console.log(ctx.chat);
  //   console.log(ctx.chat?.type);
  //   console.log(ctx.from);
  //   console.log(ctx.from?.username);
  // }
}
