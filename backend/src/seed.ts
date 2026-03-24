import { DataSource } from 'typeorm';
import { Story } from './stories/entities/story.entity';
import { Chapter } from './chapters/entities/chapter.entity';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Seed script that imports the existing chapter text files into the database.
 * Run with: npx ts-node -r tsconfig-paths/register src/seed.ts
 */
async function seed() {
  const dataSource = new DataSource({
    type: 'postgres',
    host: process.env.DATABASE_HOST || 'localhost',
    port: parseInt(process.env.DATABASE_PORT || '5432', 10),
    username: process.env.DATABASE_USERNAME || 'postgres',
    password: process.env.DATABASE_PASSWORD || 'postgres',
    database: process.env.DATABASE_NAME || 'story_db',
    entities: [Story, Chapter],
    synchronize: true,
  });

  await dataSource.initialize();
  console.log('Database connection established.');

  const storyRepo = dataSource.getRepository(Story);
  const chapterRepo = dataSource.getRepository(Chapter);

  // Create a story from the existing text files
  const story = storyRepo.create({
    title: 'A Tale of Two Cities',
    description: 'A story imported from the original chapter text files in the repository.',
    author: 'Unknown',
    isPublished: false,
  });
  const savedStory = await storyRepo.save(story);
  console.log(`Created story: "${savedStory.title}" (${savedStory.id})`);

  // Map of file names to chapter info
  const chapterFiles = [
    { file: 'chaptr1.txt', title: 'Chapter 1', number: 1 },
    { file: 'chapter2.txt', title: 'Chapter 2', number: 2 },
    { file: 'chapter3.txt', title: 'Chapter 3', number: 3 },
  ];

  const rootDir = path.resolve(__dirname, '../../');

  for (const ch of chapterFiles) {
    const filePath = path.join(rootDir, ch.file);
    if (!fs.existsSync(filePath)) {
      console.warn(`File not found, skipping: ${filePath}`);
      continue;
    }

    const content = fs.readFileSync(filePath, 'utf-8').trim();
    const chapter = chapterRepo.create({
      title: ch.title,
      content,
      chapterNumber: ch.number,
      storyId: savedStory.id,
    });
    const savedChapter = await chapterRepo.save(chapter);
    console.log(`  Created chapter: "${savedChapter.title}" (#${savedChapter.chapterNumber})`);
  }

  console.log('Seed completed successfully.');
  await dataSource.destroy();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
