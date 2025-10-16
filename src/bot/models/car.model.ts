import { Column, DataType, Model, Table } from "sequelize-typescript";

interface ICarCreationAttr {
  user_id: number | undefined;
  last_state: string;
}

@Table({ tableName: "car" })
export class Car extends Model<Car, ICarCreationAttr> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  })
  declare id: number;

  @Column({
    type: DataType.BIGINT,
    primaryKey: true,
  })
  declare user_id: number;

  @Column({
    type: DataType.STRING(50),
  })
  declare car_number: string;

  @Column({
    type: DataType.INTEGER(),
  })
  declare year: number;

  @Column({
    type: DataType.STRING(30),
  })
  declare brand: string;

  @Column({
    type: DataType.STRING(30),
  })
  declare color: string;

  @Column({
    type: DataType.STRING(50),
  })
  declare last_state: string;
}
