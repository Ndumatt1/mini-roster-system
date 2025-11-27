import { DataSource } from 'typeorm';
import { User } from '../entities/user.entity';
import { Shift } from '../entities/shift.entity';
import { Assignment, AssignmentStatus } from '../entities/assignment.entity';
import { v4 as uuidv4 } from 'uuid';
import * as dotenv from 'dotenv';

dotenv.config();

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: Number(process.env.DATABASE_PORT || 5432),
  username: process.env.DATABASE_USER || 'postgres',
  password: process.env.DATABASE_PASS || 'postgres',
  database: process.env.DATABASE_NAME || 'rosterdb',
  synchronize: true,
  logging: true,
  entities: [User, Shift, Assignment],
});

async function seed() {
  await AppDataSource.initialize();
  const userRepo = AppDataSource.getRepository(User);
  const shiftRepo = AppDataSource.getRepository(Shift);
  const assignmentRepo = AppDataSource.getRepository(Assignment);

  console.log('Clearing old data...');
  // Use TRUNCATE ... CASCADE to handle foreign keys
  await AppDataSource.query('TRUNCATE TABLE assignments, shifts, users CASCADE;');

  console.log('Creating users...');
  const users = userRepo.create([
    { name: 'Alice Admin', email: 'alice@example.com', role: 'admin' },
    { name: 'Bob User', email: 'bob@example.com', role: 'user' },
    { name: 'Charlie User', email: 'charlie@example.com', role: 'user' },
  ]);
  await userRepo.save(users);

  console.log('Creating shifts...');
  const today = new Date();
  const shifts: Shift[] = [];

  for (let i = 0; i < 3; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i * 2); // every 2 days
    const shift = shiftRepo.create({
      date: date.toISOString().slice(0, 10),
      startTime: '09:00:00',
      endTime: '17:00:00',
      label: `Day Shift ${i + 1}`,
      seriesId: uuidv4(),
    });
    await shiftRepo.save(shift);
    shifts.push(shift);
  }

  console.log('Creating assignments...');
  for (const shift of shifts) {
    const assignments = assignmentRepo.create([
      {
        shift,
        user: users[1], // Bob
        status: AssignmentStatus.ASSIGNED,
      },
      {
        shift,
        user: null,
        status: AssignmentStatus.OPEN,
      },
    ]);
    await assignmentRepo.save(assignments);
  }

  console.log('Seeding complete!');
  await AppDataSource.destroy();
}

seed().catch((err) => {
  console.error('Error seeding data', err);
});
