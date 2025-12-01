import {
  Controller,
  Post as HttpPost,
  Get,
  Delete,
  Body,
  Param,
  UseInterceptors,
} from "@nestjs/common";
import { ArticlesService } from "./articles.service";
import { CreateArticleDto } from "./dto/create-article.dto";
import { TransformInterceptor } from "../interceptors/transform.interceptor";

@Controller("articles")
export class ArticlesController {
  constructor(private articlesService: ArticlesService) {}

  @HttpPost()
  @UseInterceptors(TransformInterceptor) // Method-level binding example
  create(@Body() dto: CreateArticleDto) {
    return this.articlesService.create(dto);
  }

  @Get()
  findAll() {
    return this.articlesService.findAll();
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.articlesService.remove(Number(id));
  }
}
