import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { ArticlesService } from "./articles.service";
import { ArticlesController } from "./articles.controller";
import { Post} from "../articles/model/post.model";
import { User } from "../users/entities/user.model";

@Module({
  imports: [SequelizeModule.forFeature([Post, User])],
  controllers: [ArticlesController],
  providers: [ArticlesService],
})
export class ArticlesModule {}
