import { createClerkClient } from '@clerk/backend';

const clerk = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY });

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const { email } = req.query;
  if (!email) return res.status(400).json({ isPro: false, error: 'email required' });

  try {
    const result = await clerk.users.getUserList({ emailAddress: [email] });
    const user = result.data?.[0];
    const meta = user?.publicMetadata ?? {};

    return res.json({
      isPro: meta.status === 'active',
      isMax: meta.status === 'active' && meta.plan === 'max',
      plan: meta.plan ?? 'free',
    });
  } catch {
    return res.json({ isPro: false, isMax: false, plan: 'free' });
  }
}
