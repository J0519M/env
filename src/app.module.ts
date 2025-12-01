import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { SequelizeModule } from "@nestjs/sequelize";
import { UsersModule } from "./users/users.module";
import { ArticlesModule } from "./articles/articles.module";
import { User } from "./users/entities/user.model";
import { Post } from "./articles/model/post.model";


@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    SequelizeModule.forRoot({
      dialect: "mysql",
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT) || 3306,
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      models: [User, Post],
      autoLoadModels: true,
      synchronize: true, // dev only
      logging: false,
    }),
    UsersModule,
    ArticlesModule
  ],
})
export class AppModule {}
