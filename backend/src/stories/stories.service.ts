import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Story } from './entities/story.entity';
import { CreateStoryDto } from './dto/create-story.dto';
import { UpdateStoryDto } from './dto/update-story.dto';

@Injectable()
export class StoriesService {
  constructor(
    @InjectRepository(Story)
    private readonly storyRepository: Repository<Story>,
  ) {}

  async create(createStoryDto: CreateStoryDto): Promise<Story> {
    const story = this.storyRepository.create(createStoryDto);
    return this.storyRepository.save(story);
  }

  async findAll(): Promise<Story[]> {
    return this.storyRepository.find({
      relations: ['chapters'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Story> {
    const story = await this.storyRepository.findOne({
      where: { id },
      relations: ['chapters'],
    });
    if (!story) {
      throw new NotFoundException(`Story with ID "${id}" not found`);
    }
    return story;
  }

  async update(id: string, updateStoryDto: UpdateStoryDto): Promise<Story> {
    const story = await this.findOne(id);
    Object.assign(story, updateStoryDto);
    return this.storyRepository.save(story);
  }

  async remove(id: string): Promise<void> {
    const story = await this.findOne(id);
    await this.storyRepository.remove(story);
  }
}
