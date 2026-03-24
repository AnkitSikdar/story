import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Story } from '../../stories/entities/story.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('chapters')
export class Chapter {
  @ApiProperty({ description: 'Unique identifier for the chapter' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Title of the chapter' })
  @Column({ type: 'varchar', length: 255 })
  title: string;

  @ApiProperty({ description: 'Body content of the chapter' })
  @Column({ type: 'text' })
  content: string;

  @ApiProperty({ description: 'Order/position of the chapter within the story' })
  @Column({ type: 'int' })
  chapterNumber: number;

  @ApiProperty({ description: 'The story this chapter belongs to' })
  @ManyToOne(() => Story, (story) => story.chapters, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'storyId' })
  story: Story;

  @ApiProperty({ description: 'Foreign key to the story' })
  @Column({ type: 'uuid' })
  storyId: string;

  @ApiProperty({ description: 'Creation timestamp' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  @UpdateDateColumn()
  updatedAt: Date;
}
