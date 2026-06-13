export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { planId, clerkUserId } = req.body;
  if (!planId || !clerkUserId) return res.status(400).json({ error: 'Missing planId or clerkUserId' });

  const credentials = Buffer.from(
    `${process.env.VITE_RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`
  ).toString('base64');

  try {
    const response = await fetch('https://api.razorpay.com/v1/subscriptions', {
      method: 'POST',
      headers: {
        'Content-Type':  'application/json',
        'Authorization': `Basic ${credentials}`,
      },
      body: JSON.stringify({
        plan_id:     planId,
        total_count: 100,
        quantity:    1,
        notes:       { clerk_user_id: clerkUserId },
      }),
    });

    const data = await response.json();
    if (!response.ok) return res.status(500).json({ error: data.error?.description ?? 'Razorpay error' });

    res.json({ subscriptionId: data.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
