import { db } from './src/server/db';

async function testWebhook() {
  console.log('Testing webhook functionality...');
  
  // Simulate a user creation event
  const testUser = {
    id: 'user_test_webhook_123',
    email_addresses: [{ email_address: 'webhooktest@example.com' }],
    first_name: 'Webhook',
    last_name: 'Test',
    image_url: 'https://example.com/test-image.jpg'
  };
  
  try {
    // This mimics what the webhook does
    const emailAddress = testUser.email_addresses[0]?.email_address || '';
    const firstName = testUser.first_name || '';
    const lastName = testUser.last_name || '';
    const imageUrl = testUser.image_url || '';
    
    const result = await db.user.upsert({
      where: { id: testUser.id },
      update: { 
        emailAddress, 
        firstName, 
        lastName, 
        imageUrl 
      },
      create: { 
        id: testUser.id, 
        emailAddress, 
        firstName, 
        lastName, 
        imageUrl 
      },
    });
    
    console.log('Webhook simulation successful:', result);
    
    // Verify the user was added
    const user = await db.user.findUnique({
      where: { id: testUser.id }
    });
    
    console.log('User in database:', user);
    
    // Clean up test user
    await db.user.delete({
      where: { id: testUser.id }
    });
    
    console.log('Test user cleaned up');
  } catch (error) {
    console.error('Error testing webhook:', error);
  }
}

testWebhook().catch(console.error);