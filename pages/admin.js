
import { useEffect, useState } from 'react'
import { useSupabase } from '../lib/supabaseProvider'

export default function Admin() {
  const { supabase } = useSupabase()
  const [sectors, setSectors] = useState([])
  const [pools, setPools] = useState([])
  const [form, setForm] = useState({ name:'', desc:'' })
  const [poolForm, setPoolForm] = useState({ sector_id:'', title:'', target_amount:0, share_price:0, fee_percent:20 })

  useEffect(() => {
    load()
  }, [])

  async function load() {
    const { data: sec } = await supabase.from('sectors').select()
    setSectors(sec || [])
    const { data: pl } = await supabase.from('pools').select()
    setPools(pl || [])
  }

  async function addSector() {
    await supabase.from('sectors').insert({ name: form.name, description: form.desc })
    setForm({ name:'', desc:'' })
    load()
  }

  async function addPool() {
    await supabase.from('pools').insert(poolForm)
    setPoolForm({ sector_id:'', title:'', target_amount:0, share_price:0, fee_percent:20 })
    load()
  }

  async function runDraw(poolId) {
    // call serverless API route to run draw
    const res = await fetch(`/api/run-draw?pool_id=${poolId}`)
    const data = await res.json()
    alert(JSON.stringify(data))
    load()
  }

  return (
    <div className="container">
      <h2>Admin</h2>
      <div className="card">
        <h4>Add Sector</h4>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <input placeholder="Description" value={form.desc} onChange={e=>setForm({...form, desc:e.target.value})} />
        <button className="button" onClick={addSector}>Add</button>
      </div>

      <div className="card">
        <h4>Create Pool</h4>
        <select value={poolForm.sector_id} onChange={e=>setPoolForm({...poolForm, sector_id:e.target.value})}>
          <option value="">Select sector</option>
          {sectors.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select><br/>
        <input placeholder="Title" value={poolForm.title} onChange={e=>setPoolForm({...poolForm, title:e.target.value})} /><br/>
        <input placeholder="Target amount" value={poolForm.target_amount} onChange={e=>setPoolForm({...poolForm, target_amount:Number(e.target.value)})} /><br/>
        <input placeholder="Share price" value={poolForm.share_price} onChange={e=>setPoolForm({...poolForm, share_price:Number(e.target.value)})} /><br/>
        <input placeholder="Fee percent" value={poolForm.fee_percent} onChange={e=>setPoolForm({...poolForm, fee_percent:Number(e.target.value)})} /><br/>
        <button className="button" onClick={addPool}>Create Pool</button>
      </div>

      <div className="card">
        <h4>Existing Pools</h4>
        {pools.map(p => <div key={p.id} className="card"><b>{p.title}</b><p className="small">Target: {p.target_amount} ETB | Share: {p.share_price} ETB | Status: {p.status}</p><button className="button" onClick={()=>runDraw(p.id)}>Run Draw</button></div>)}
      </div>
    </div>
  )
}
