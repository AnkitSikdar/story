import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { ChaptersService } from './chapters.service';
import { CreateChapterDto } from './dto/create-chapter.dto';
import { UpdateChapterDto } from './dto/update-chapter.dto';
import { Chapter } from './entities/chapter.entity';

@ApiTags('chapters')
@Controller('chapters')
export class ChaptersController {
  constructor(private readonly chaptersService: ChaptersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new chapter' })
  @ApiResponse({ status: 201, description: 'Chapter created successfully', type: Chapter })
  @ApiResponse({ status: 400, description: 'Bad request - validation failed' })
  create(@Body() createChapterDto: CreateChapterDto): Promise<Chapter> {
    return this.chaptersService.create(createChapterDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all chapters, optionally filtered by story' })
  @ApiQuery({ name: 'storyId', required: false, description: 'Filter chapters by story ID' })
  @ApiResponse({ status: 200, description: 'List of chapters', type: [Chapter] })
  findAll(@Query('storyId') storyId?: string): Promise<Chapter[]> {
    if (storyId) {
      return this.chaptersService.findByStory(storyId);
    }
    return this.chaptersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a chapter by ID' })
  @ApiParam({ name: 'id', description: 'Chapter UUID' })
  @ApiResponse({ status: 200, description: 'The chapter', type: Chapter })
  @ApiResponse({ status: 404, description: 'Chapter not found' })
  findOne(@Param('id', ParseUUIDPipe) id: string): Promise<Chapter> {
    return this.chaptersService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a chapter' })
  @ApiParam({ name: 'id', description: 'Chapter UUID' })
  @ApiResponse({ status: 200, description: 'Chapter updated successfully', type: Chapter })
  @ApiResponse({ status: 404, description: 'Chapter not found' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateChapterDto: UpdateChapterDto,
  ): Promise<Chapter> {
    return this.chaptersService.update(id, updateChapterDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a chapter' })
  @ApiParam({ name: 'id', description: 'Chapter UUID' })
  @ApiResponse({ status: 204, description: 'Chapter deleted successfully' })
  @ApiResponse({ status: 404, description: 'Chapter not found' })
  remove(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.chaptersService.remove(id);
  }
}
