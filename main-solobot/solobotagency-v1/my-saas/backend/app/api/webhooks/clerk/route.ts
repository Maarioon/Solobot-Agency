import { Webhook } from 'svix'
import { headers } from 'next/headers'
import { WebhookEvent } from '@clerk/nextjs/server'
import { upsertUser, deleteUser } from '@/lib/db/queries'
import { NextResponse } from 'next/server'
import { logger } from "@/lib/utils/logger";

export async function POST(req: Request) {
  // You can find this in the Clerk Dashboard -> Webhooks -> choose the webhook
  const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET

  if (!WEBHOOK_SECRET) {
    logger.error('Missing WEBHOOK_SECRET for Clerk sync');
    throw new Error('Please add WEBHOOK_SECRET from Clerk Dashboard to .env or .env.local')
  }

  // Get the headers
  const headerPayload = headers()
  const svix_id = headerPayload.get('svix-id')
  const svix_timestamp = headerPayload.get('svix-timestamp')
  const svix_signature = headerPayload.get('svix-signature')

  // If there are no headers, error out
  if (!svix_id || !svix_timestamp || !svix_signature) {
    logger.warn('Clerk webhook triggered without svix headers');
    return new Response('Error occured -- no svix headers', {
      status: 400,
    })
  }

  // Get the body
  const payload = await req.json()
  const body = JSON.stringify(payload)

  // Create a new Svix instance with your secret.
  const wh = new Webhook(WEBHOOK_SECRET)

  let evt: WebhookEvent

  // Verify the payload with the headers
  try {
    evt = wh.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    }) as WebhookEvent
  } catch (err) {
    logger.error('Error verifying Clerk webhook signature', err);
    return new Response('Error occured', {
      status: 400,
    })
  }

  // Handle the webhook
  const eventType = evt.type

  try {
    if (eventType === 'user.created' || eventType === 'user.updated') {
      const { id, email_addresses, first_name, last_name, image_url } = evt.data
      
      const email = email_addresses[0]?.email_address
      const name = [first_name, last_name].filter(Boolean).join(' ') || null
      
      if (!email) {
        throw new Error('User has no primary email address')
      }

      await upsertUser(id, email, name, image_url)
      logger.info(`User sync successful: ${id} (${eventType})`);
    }

    if (eventType === 'user.deleted') {
      const { id } = evt.data
      
      if (id) {
        await deleteUser(id)
        logger.info(`User deletion successful: ${id}`);
      }
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    logger.error('Clerk webhook event processing failed', error, { eventType });
    return NextResponse.json({ error: 'Database sync failed' }, { status: 500 })
  }
}
