import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Chapter } from '../../chapters/entities/chapter.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('stories')
export class Story {
  @ApiProperty({ description: 'Unique identifier for the story' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Title of the story' })
  @Column({ type: 'varchar', length: 255 })
  title: string;

  @ApiProperty({ description: 'Short description or synopsis of the story' })
  @Column({ type: 'text', nullable: true })
  description: string;

  @ApiProperty({ description: 'Author of the story' })
  @Column({ type: 'varchar', length: 255, nullable: true })
  author: string;

  @ApiProperty({ description: 'Whether the story is published' })
  @Column({ type: 'boolean', default: false })
  isPublished: boolean;

  @ApiProperty({ description: 'Chapters belonging to this story', type: () => [Chapter] })
  @OneToMany(() => Chapter, (chapter) => chapter.story, { cascade: true })
  chapters: Chapter[];

  @ApiProperty({ description: 'Creation timestamp' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  @UpdateDateColumn()
  updatedAt: Date;
}
