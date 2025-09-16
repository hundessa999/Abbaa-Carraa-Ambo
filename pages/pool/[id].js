
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { useSupabase } from '../../lib/supabaseProvider'

export default function PoolPage() {
  const router = useRouter()
  const { id } = router.query
  const { supabase } = useSupabase()
  const [pool, setPool] = useState(null)
  const [shares, setShares] = useState([])
  const [buyQty, setBuyQty] = useState(1)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!id) return
    supabase.from('pools').select().eq('id', id).single().then(({ data }) => setPool(data))
    supabase.from('shares').select().eq('pool_id', id).then(({ data }) => setShares(data || []))
  }, [id])

  async function handleBuy() {
    // Placeholder: in production integrate Telebirr/payment gateway
    // Here we'll insert a share record indicating payment_tx = "manual-test"
    if (!pool) return
    const amount = pool.share_price * buyQty
    const phone = window.prompt('Enter your phone number (for testing):')
    if (!phone) return
    // ensure user exists
    let { data: user } = await supabase.from('users').select().eq('phone', phone).single()
    if (!user) {
      const res = await supabase.from('users').insert({ phone }).select().single()
      user = res.data || res
    }
    // create shares records
    for (let i = 0; i < buyQty; i++) {
      await supabase.from('shares').insert({
        pool_id: pool.id,
        user_id: user.id,
        amount: pool.share_price,
        payment_tx: 'manual-test'
      })
    }
    setMessage('Payment recorded (test). Refreshing...')
    setTimeout(() => window.location.reload(), 1000)
  }

  return (
    <div className="container">
      <a href="/">← Back</a>
      {pool && (
        <>
          <h2>{pool.title}</h2>
          <p className="small">Target: {pool.target_amount} ETB | Share: {pool.share_price} ETB | Fee: {pool.fee_percent}%</p>
          <p className="small">Status: {pool.status}</p>
          <div style={{marginTop:12}}>
            <label>Buy quantity:</label>
            <input type="number" min="1" value={buyQty} onChange={(e)=>setBuyQty(Number(e.target.value))} style={{marginLeft:8, padding:6}} />
            <button className="button" onClick={handleBuy} style={{marginLeft:8}}>Buy (Test)</button>
          </div>
          <p className="small" style={{marginTop:8}}>{message}</p>
          <div style={{marginTop:12}}>
            <h4>Participants ({shares.length})</h4>
            <ul>
              {shares.map(s => <li key={s.id} className="small">{s.user_id} - {s.amount} ETB - {s.payment_tx}</li>)}
            </ul>
          </div>
        </>
      )}
    </div>
  )
}
