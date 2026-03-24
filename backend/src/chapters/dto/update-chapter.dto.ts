import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsInt, MaxLength, Min } from 'class-validator';

export class UpdateChapterDto {
  @ApiPropertyOptional({ description: 'Title of the chapter' })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  title?: string;

  @ApiPropertyOptional({ description: 'Body content of the chapter' })
  @IsString()
  @IsOptional()
  content?: string;

  @ApiPropertyOptional({ description: 'Chapter number/order within the story' })
  @IsInt()
  @IsOptional()
  @Min(1)
  chapterNumber?: number;
}
