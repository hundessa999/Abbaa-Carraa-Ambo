
import { createClient } from '@supabase/supabase-js'
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY
const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)

export default async function handler(req, res) {
  const { share_id } = req.query
  if (!share_id) return res.status(400).json({ error: 'missing share_id' })
  const { data: share } = await supabaseAdmin.from('shares').select().eq('id', share_id).single()
  if (!share) return res.status(404).json({ error: 'not found' })
  // simple JSON receipt
  res.setHeader('Content-Type', 'application/json')
  res.status(200).json({
    receipt_id: share.id,
    pool_id: share.pool_id,
    user_id: share.user_id,
    amount: share.amount,
    created_at: share.created_at
  })
}
