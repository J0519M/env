import { IsString, IsNotEmpty, IsOptional, IsNumber } from "class-validator";

export class CreateArticleDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsOptional()
  content?: string;

  @IsNumber()
  userId: number;
}
