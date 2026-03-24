import { PartialType } from '@nestjs/mapped-types';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { CreateStoryDto } from './create-story.dto';

export class UpdateStoryDto extends PartialType(CreateStoryDto) {
  @ApiPropertyOptional({ description: 'Title of the story' })
  title?: string;

  @ApiPropertyOptional({ description: 'Short description or synopsis' })
  description?: string;

  @ApiPropertyOptional({ description: 'Author of the story' })
  author?: string;

  @ApiPropertyOptional({ description: 'Whether the story is published' })
  isPublished?: boolean;
}
