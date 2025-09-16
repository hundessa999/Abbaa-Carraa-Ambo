
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY

const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)

export default async function handler(req, res) {
  const pool_id = req.query.pool_id
  if (!pool_id) return res.status(400).json({ error: 'missing pool_id' })

  // check pool and status
  const { data: pool } = await supabaseAdmin.from('pools').select().eq('id', pool_id).single()
  if (!pool) return res.status(404).json({ error: 'pool not found' })
  if (pool.status === 'closed') return res.status(400).json({ error: 'pool already closed' })

  // sum shares
  const { data: shares } = await supabaseAdmin.from('shares').select().eq('pool_id', pool_id)
  if (!shares || shares.length === 0) return res.status(400).json({ error: 'no shares' })

  // simple random winner
  const rndIndex = Math.floor(Math.random() * shares.length)
  const winner = shares[rndIndex]

  // update pool winner and status
  await supabaseAdmin.from('pools').update({ winner_user_id: winner.user_id, status: 'closed', closed_at: new Date().toISOString() }).eq('id', pool_id)
  // record a transaction for fee and payout (simple)
  const fee = Number(pool.target_amount) * (Number(pool.fee_percent)/100)
  await supabaseAdmin.from('transactions').insert([{ user_id: winner.user_id, pool_id, type: 'payout', amount: Number(pool.target_amount) - fee }, { user_id: null, pool_id, type: 'fee', amount: fee }])

  return res.status(200).json({ success: true, winner_user_id: winner.user_id, ticket_id: winner.id })
}
