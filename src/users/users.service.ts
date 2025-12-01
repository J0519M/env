import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { User } from "./entities/user.model";
import { Post } from "../articles/model/post.model";

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User) private userModel: typeof User,
    @InjectModel(Post) private postModel: typeof Post
  ) {}

  async create(dto: Partial<User>) {
    const { id, name, ...rest } = dto;
    return this.userModel.create({ name, ...rest });
  }

  async findAll() {
    return this.userModel.findAll({ include: { model: Post } });
  }

  async findOne(id: number) {
    const user = await this.userModel.findByPk(id, {
      include: { model: Post },
    });
    if (!user) throw new NotFoundException("User not found");
    return user;
  }

  // Delete user with check for articles
  async remove(id: number) {
    const user = await this.userModel.findByPk(id, {
      include: { model: Post },
    });
    if (!user) throw new NotFoundException("User not found");

    if (user.articles && user.articles.length > 0) {
      // If there are articles, throw and instruct to delete articles first
      throw new BadRequestException(
        "User has articles. Delete articles first."
      );
    }

    await user.destroy();
    return { message: "User deleted" };
  }
}
