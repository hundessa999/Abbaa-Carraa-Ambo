
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useSupabase } from '../../lib/supabaseProvider'

export default function SectorPage() {
  const router = useRouter()
  const { id } = router.query
  const { supabase } = useSupabase()
  const [sector, setSector] = useState(null)
  const [pools, setPools] = useState([])

  useEffect(() => {
    if (!id) return
    supabase.from('sectors').select().eq('id', id).single().then(({ data }) => setSector(data))
    supabase.from('pools').select().eq('sector_id', id).then(({ data }) => setPools(data || []))
  }, [id])

  return (
    <div className="container">
      <Link href="/">← Back</Link>
      {sector && <h2>{sector.name}</h2>}
      <div>
        {pools.length === 0 && <p className="small">No pools. Admin can create pools for this sector.</p>}
        {pools.map(p => (
          <div key={p.id} className="card">
            <h4>{p.title}</h4>
            <p className="small">Target: {p.target_amount} ETB | Share: {p.share_price} ETB | Fee: {p.fee_percent}%</p>
            <p className="small">Status: {p.status}</p>
            <Link href={`/pool/${p.id}`}><button className="button">Open</button></Link>
          </div>
        ))}
      </div>
    </div>
  )
}
