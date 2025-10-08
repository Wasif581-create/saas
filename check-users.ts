import { db } from './src/server/db';

async function checkUsers() {
  console.log('Checking users in the database...');
  
  try {
    const users = await db.user.findMany();
    console.log(`Found ${users.length} users in the database:`);
    
    for (const user of users) {
      console.log(`- ID: ${user.id}`);
      console.log(`  Email: ${user.emailAddress}`);
      console.log(`  Name: ${user.firstName} ${user.lastName}`);
      console.log(`  Image URL: ${user.imageUrl}`);
      console.log('---');
    }
  } catch (error) {
    console.error('Error checking users:', error);
  }
}

checkUsers().catch(console.error);