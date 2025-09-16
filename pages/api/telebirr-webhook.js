
export default async function handler(req, res) {
  // Placeholder for Telebirr webhook integration.
  // Telebirr will post payment events to this endpoint. Verify signature using TELEBIRR_SECRET env var.
  // Expected steps:
  // 1) Validate signature
  // 2) Extract payment reference, amount, phone, pool_id (from metadata)
  // 3) Insert a shares record into 'shares' table using Supabase service role or via backend
  // 4) Respond 200

  console.log('telebirr webhook', req.body)
  res.status(200).json({ received: true })
}
