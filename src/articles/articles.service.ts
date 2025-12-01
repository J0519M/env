import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { Post } from "../articles/model/post.model";
import { User } from "../users/entities/user.model";
import { CreateArticleDto } from "./dto/create-article.dto";

@Injectable()
export class ArticlesService {
  constructor(
    @InjectModel(Post) private postModel: typeof Post,
    @InjectModel(User) private userModel: typeof User
  ) {}

  async create(dto: CreateArticleDto) {
    const user = await this.userModel.findByPk(dto.userId);
    if (!user) throw new NotFoundException("User not found");

    return this.postModel.create(dto); 
  }

  async findAll() {
    return this.postModel.findAll({ include: [User] });
  }

  async remove(id: number) {
    const post = await this.postModel.findByPk(id);
    if (!post) throw new NotFoundException("Post not found");

    await post.destroy();
    return { message: "Post deleted" };
  }
}
