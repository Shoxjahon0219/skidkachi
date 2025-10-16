import {
  Action,
  Command,
  Ctx,
  Hears,
  On,
  Start,
  Update,
} from "nestjs-telegraf";
import { Context, Markup } from "telegraf";
import { CarService } from "./car.service";

@Update()
export class CarUpdate {
  constructor(private readonly carService: CarService) {}

  @Hears("Mashinalar")
  async hearscar(@Ctx() ctx: Context) {
    await this.carService.carMenu(ctx);
  }

  @Hears("Yangi mashina qoshish")
  async addNewcar(@Ctx() ctx: Context) {
    await this.carService.addNewCar(ctx);
  }

  @Hears("Mening mashinalarim")
  async showCar(@Ctx() ctx: Context) {
    await this.carService.showCar(ctx);
  }

  @Action(/^delc_+\d+$/)
  async delCar(@Ctx() ctx: Context) {
    await this.carService.delCar(ctx);
  }
}
