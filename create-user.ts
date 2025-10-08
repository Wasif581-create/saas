import { db } from './src/server/db';

async function createUser() {
  // Replace these values with your actual user data
  const userId = 'user_XXXXXXXXXXXXXXXXXXXXXXXX'; // Get this from your Clerk dashboard
  const emailAddress = 'your-email@example.com';
  const firstName = 'Your';
  const lastName = 'Name';
  const imageUrl = '';

  try {
    const user = await db.user.upsert({
      where: { id: userId },
      update: { emailAddress, firstName, lastName, imageUrl },
      create: { id: userId, emailAddress, firstName, lastName, imageUrl },
    });
    console.log('User created/updated successfully:', user);
  } catch (error) {
    console.error('Error creating/updating user:', error);
  }
}

createUser();