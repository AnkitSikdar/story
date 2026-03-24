import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsInt, IsUUID, MaxLength, Min } from 'class-validator';

export class CreateChapterDto {
  @ApiProperty({ description: 'Title of the chapter', example: 'Chapter 1: The Beginning' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title: string;

  @ApiProperty({ description: 'Body content of the chapter', example: 'It was the best of times...' })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiProperty({ description: 'Chapter number/order within the story', example: 1 })
  @IsInt()
  @Min(1)
  chapterNumber: number;

  @ApiProperty({ description: 'ID of the story this chapter belongs to' })
  @IsUUID()
  @IsNotEmpty()
  storyId: string;
}
