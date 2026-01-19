import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL environment variable is not set');
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const existingTasks = await prisma.task.count();
  if (existingTasks > 0) {
    console.log('Seed skipped: tasks already exist.');
    return;
  }

  const meditation = await prisma.task.create({
    data: {
      title: 'Morning Meditation',
      time: '06:00',
      order: 1,
      repeatDays: ['MON', 'TUE', 'WED', 'THU', 'FRI'],
    },
  });

  const workout = await prisma.task.create({
    data: {
      title: 'Exercise/Workout',
      time: '06:30',
      order: 2,
      repeatDays: ['MON', 'WED', 'FRI'],
    },
  });

  const shower = await prisma.task.create({
    data: {
      title: 'Cold Shower',
      time: '18:30',
      order: 3,
      repeatDays: ['TUE', 'THU', 'SAT'],
    },
  });

  await prisma.completion.createMany({
    data: [
      { taskId: meditation.id, date: new Date('2026-01-04'), completed: true },
      { taskId: workout.id, date: new Date('2026-01-04'), completed: true },
      { taskId: shower.id, date: new Date('2026-01-04'), completed: false },
    ],
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
