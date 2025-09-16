
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useSupabase } from '../lib/supabaseProvider'

export default function Home() {
  const { supabase } = useSupabase()
  const [sectors, setSectors] = useState([])

  useEffect(() => {
    supabase.from('sectors').select().then(({ data, error }) => {
      if (!error) setSectors(data || [])
    })
  }, [])

  return (
    <div className="container">
      <div className="header">
        <h1>Community Pools (Ambo Pilot)</h1>
        <Link href="/admin">Admin</Link>
      </div>

      <div className="card">
        <h3>Browse Sectors</h3>
        {sectors.length === 0 && <p className="small">No sectors yet. Admin can add sectors.</p>}
        {sectors.map(s => (
          <div key={s.id} className="card" style={{marginBottom:8}}>
            <h4>{s.name}</h4>
            <p className="small">{s.description}</p>
            <Link href={`/sector/${s.id}`}><button className="button">View Pools</button></Link>
          </div>
        ))}
      </div>

      <div className="card">
        <h3>What is this?</h3>
        <p className="small">People pool money to buy items (machines, cars, etc.). When the target is reached a winner is drawn. Platform fee is configurable (default 20%).</p>
      </div>
    </div>
  )
}
