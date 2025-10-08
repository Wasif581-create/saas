import { db } from './src/server/db';

async function testDb() {
  try {
    // Try to query the database
    const users = await db.user.findMany({
      take: 1
    });
    console.log('Database connection successful');
    console.log('Sample user:', users[0]);
  } catch (error) {
    console.error('Database connection failed:', error);
  }
}

testDb();