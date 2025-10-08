import { db } from "@/server/db";
import { Webhook } from 'svix'
import { headers } from 'next/headers'

export const POST = async (req: Request) => {
  console.log('Clerk webhook received');
  
  // Get the headers
  const headerPayload = headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  console.log('Webhook headers:', { svix_id, svix_timestamp, svix_signature });

  // If there are no headers, error out
  if (!svix_id || !svix_timestamp || !svix_signature) {
    console.error('Error: Missing svix headers');
    return new Response('Error occured -- no svix headers', {
      status: 400
    })
  }

  // Get the body
  let payload;
  try {
    payload = await req.json();
    console.log('Webhook payload:', payload);
  } catch (err) {
    console.error('Error parsing webhook payload:', err);
    return new Response('Error parsing payload', {
      status: 400
    })
  }
  
  const body = JSON.stringify(payload);

  // Create a new Svix instance with your secret.
  const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET || '');

  let evt: any;

  // Verify the payload with the headers
  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as any;
    console.log('Webhook verified successfully');
  } catch (err) {
    console.error('Error verifying webhook:', err);
    return new Response('Error occured', {
      status: 400
    })
  }

  // Get the ID and type
  const { id } = evt.data;
  const eventType = evt.type;

  console.log(`Webhook with an ID of ${id} and type of ${eventType}`);

  // Handle the event
  if (eventType === 'user.created' || eventType === 'user.updated') {
    const { email_addresses, first_name, last_name, image_url, id } = evt.data;
    const emailAddress = email_addresses[0]?.email_address;

    console.log('Processing user data:', { id, emailAddress, first_name, last_name, image_url });

    try {
      await db.user.upsert({
        where: { id },
        update: { emailAddress, firstName: first_name, lastName: last_name, imageUrl: image_url },
        create: { id, emailAddress, firstName: first_name, lastName: last_name, imageUrl: image_url },
      });
      console.log(`User ${id} created/updated successfully`);
    } catch (error) {
      console.error('Error creating/updating user:', error);
      return new Response('Error creating/updating user', {
        status: 500
      })
    }
  }

  return new Response('Webhook received', { status: 200 });
}