import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { ChaptersService } from './chapters.service';
import { Chapter } from './entities/chapter.entity';
import { CreateChapterDto } from './dto/create-chapter.dto';

describe('ChaptersService', () => {
  let service: ChaptersService;
  let repository: Repository<Chapter>;

  const mockChapterId = '223e4567-e89b-12d3-a456-426614174000';

  const mockChapter: Partial<Chapter> = {
    id: mockChapterId,
    title: 'Chapter 1',
    content: 'It was the best of times...',
    chapterNumber: 1,
    storyId: '123e4567-e89b-12d3-a456-426614174000',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockRepository = {
    create: jest.fn().mockImplementation((dto) => ({ ...mockChapter, ...dto })),
    save: jest.fn().mockImplementation((entity) => Promise.resolve({ ...mockChapter, ...entity })),
    find: jest.fn().mockResolvedValue([mockChapter]),
    findOne: jest.fn().mockResolvedValue(mockChapter),
    remove: jest.fn().mockResolvedValue(mockChapter),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ChaptersService,
        {
          provide: getRepositoryToken(Chapter),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<ChaptersService>(ChaptersService);
    repository = module.get<Repository<Chapter>>(getRepositoryToken(Chapter));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a chapter', async () => {
      const dto: CreateChapterDto = {
        title: 'New Chapter',
        content: 'Some content',
        chapterNumber: 1,
        storyId: '123e4567-e89b-12d3-a456-426614174000',
      };

      const result = await service.create(dto);
      expect(repository.create).toHaveBeenCalledWith(dto);
      expect(repository.save).toHaveBeenCalled();
      expect(result.title).toBe('New Chapter');
    });
  });

  describe('findAll', () => {
    it('should return an array of chapters', async () => {
      const result = await service.findAll();
      expect(repository.find).toHaveBeenCalledWith({
        relations: ['story'],
        order: { chapterNumber: 'ASC' },
      });
      expect(result).toEqual([mockChapter]);
    });
  });

  describe('findByStory', () => {
    it('should return chapters for a specific story', async () => {
      const storyId = '123e4567-e89b-12d3-a456-426614174000';
      const result = await service.findByStory(storyId);
      expect(repository.find).toHaveBeenCalledWith({
        where: { storyId },
        order: { chapterNumber: 'ASC' },
      });
      expect(result).toEqual([mockChapter]);
    });
  });

  describe('findOne', () => {
    it('should return a chapter by ID', async () => {
      const result = await service.findOne(mockChapterId);
      expect(result).toEqual(mockChapter);
    });

    it('should throw NotFoundException when chapter not found', async () => {
      mockRepository.findOne.mockResolvedValueOnce(null);
      await expect(service.findOne('nonexistent-id')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('update', () => {
    it('should update a chapter', async () => {
      const updateDto = { title: 'Updated Chapter' };
      const result = await service.update(mockChapterId, updateDto);
      expect(result.title).toBe('Updated Chapter');
    });
  });

  describe('remove', () => {
    it('should remove a chapter', async () => {
      await service.remove(mockChapterId);
      expect(repository.remove).toHaveBeenCalled();
    });
  });
});
