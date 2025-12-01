import { Table, Column, Model, DataType, HasMany } from "sequelize-typescript";
import { Post } from "../../articles/model/post.model";

@Table({ tableName: "users", timestamps: true })
export class User extends Model<User> {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  declare id: number;

  @Column({ allowNull: false })
  name: string;

  @HasMany(() => Post)
  articles: Post[];
}
