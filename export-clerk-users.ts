import { createClerkClient } from '@clerk/clerk-sdk-node';
import { db } from './src/server/db';

// Initialize Clerk with the secret key
const clerk = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY });

async function exportAllUsers() {
  console.log('Starting user export from Clerk to database...');
  
  try {
    // Fetch all users from Clerk
    const response = await clerk.users.getUserList({
      limit: 100, // Adjust this limit as needed
      offset: 0,
    });
    
    const userList = response.data;
    console.log(`Found ${userList.length} users in Clerk`);
    
    let createdUsers = 0;
    let updatedUsers = 0;
    
    // Process each user
    for (const clerkUser of userList) {
      try {
        const emailAddress = clerkUser.emailAddresses[0]?.emailAddress || '';
        const firstName = clerkUser.firstName || '';
        const lastName = clerkUser.lastName || '';
        const imageUrl = clerkUser.imageUrl || '';
        
        // Upsert user into the database
        const result = await db.user.upsert({
          where: { id: clerkUser.id },
          update: { 
            emailAddress, 
            firstName, 
            lastName, 
            imageUrl 
          },
          create: { 
            id: clerkUser.id, 
            emailAddress, 
            firstName, 
            lastName, 
            imageUrl 
          },
        });
        
        if (result) {
          console.log(`Processed user: ${clerkUser.id} - ${emailAddress}`);
        }
      } catch (error) {
        console.error(`Error processing user ${clerkUser.id}:`, error);
      }
    }
    
    console.log(`Export completed. Created/Updated: ${userList.length} users`);
  } catch (error) {
    console.error('Error exporting users:', error);
  }
}

// Run the export
exportAllUsers().catch(console.error);