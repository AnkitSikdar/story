import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { StoriesService } from './stories.service';
import { Story } from './entities/story.entity';
import { CreateStoryDto } from './dto/create-story.dto';

describe('StoriesService', () => {
  let service: StoriesService;
  let repository: Repository<Story>;

  const mockStoryId = '123e4567-e89b-12d3-a456-426614174000';

  const mockStory: Partial<Story> = {
    id: mockStoryId,
    title: 'Test Story',
    description: 'A test story',
    author: 'Test Author',
    isPublished: false,
    chapters: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockRepository = {
    create: jest.fn().mockImplementation((dto) => ({ ...mockStory, ...dto })),
    save: jest.fn().mockImplementation((entity) => Promise.resolve({ ...mockStory, ...entity })),
    find: jest.fn().mockResolvedValue([mockStory]),
    findOne: jest.fn().mockResolvedValue(mockStory),
    remove: jest.fn().mockResolvedValue(mockStory),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StoriesService,
        {
          provide: getRepositoryToken(Story),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<StoriesService>(StoriesService);
    repository = module.get<Repository<Story>>(getRepositoryToken(Story));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a story', async () => {
      const dto: CreateStoryDto = {
        title: 'New Story',
        description: 'A new story',
        author: 'Author',
      };

      const result = await service.create(dto);
      expect(repository.create).toHaveBeenCalledWith(dto);
      expect(repository.save).toHaveBeenCalled();
      expect(result.title).toBe('New Story');
    });
  });

  describe('findAll', () => {
    it('should return an array of stories', async () => {
      const result = await service.findAll();
      expect(repository.find).toHaveBeenCalledWith({
        relations: ['chapters'],
        order: { createdAt: 'DESC' },
      });
      expect(result).toEqual([mockStory]);
    });
  });

  describe('findOne', () => {
    it('should return a story by ID', async () => {
      const result = await service.findOne(mockStoryId);
      expect(repository.findOne).toHaveBeenCalledWith({
        where: { id: mockStoryId },
        relations: ['chapters'],
      });
      expect(result).toEqual(mockStory);
    });

    it('should throw NotFoundException when story not found', async () => {
      mockRepository.findOne.mockResolvedValueOnce(null);
      await expect(service.findOne('nonexistent-id')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('update', () => {
    it('should update a story', async () => {
      const updateDto = { title: 'Updated Story' };
      const result = await service.update(mockStoryId, updateDto);
      expect(result.title).toBe('Updated Story');
    });
  });

  describe('remove', () => {
    it('should remove a story', async () => {
      await service.remove(mockStoryId);
      expect(repository.remove).toHaveBeenCalled();
    });
  });
});
