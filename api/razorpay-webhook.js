import crypto from 'crypto';
import { createClerkClient } from '@clerk/backend';

const clerk = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY });

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const signature = req.headers['x-razorpay-signature'];
  const body = JSON.stringify(req.body);
  const expected = crypto
    .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET)
    .update(body)
    .digest('hex');

  if (signature !== expected) return res.status(400).json({ error: 'Invalid signature' });

  const { event, payload } = req.body;
  const sub = payload?.subscription?.entity;
  const clerkUserId = sub?.notes?.clerk_user_id;

  if (!clerkUserId) return res.status(400).json({ error: 'Missing clerk_user_id in notes' });

  if (event === 'subscription.activated' || event === 'subscription.charged') {
    await clerk.users.updateUserMetadata(clerkUserId, {
      publicMetadata: {
        plan: 'pro',
        status: 'active',
        razorpay_sub_id: sub.id,
        ends_at: sub.current_end,
      },
    });
  }

  if (event === 'subscription.cancelled' || event === 'subscription.expired') {
    await clerk.users.updateUserMetadata(clerkUserId, {
      publicMetadata: { plan: null, status: 'cancelled', razorpay_sub_id: null },
    });
  }

  res.json({ ok: true });
}
