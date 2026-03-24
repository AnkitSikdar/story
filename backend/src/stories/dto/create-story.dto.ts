import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsBoolean, MaxLength } from 'class-validator';

export class CreateStoryDto {
  @ApiProperty({ description: 'Title of the story', example: 'A Tale of Two Cities' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title: string;

  @ApiPropertyOptional({ description: 'Short description or synopsis', example: 'A classic novel set during the French Revolution' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ description: 'Author of the story', example: 'Charles Dickens' })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  author?: string;

  @ApiPropertyOptional({ description: 'Whether the story is published', default: false })
  @IsBoolean()
  @IsOptional()
  isPublished?: boolean;
}
