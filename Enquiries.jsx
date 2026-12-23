import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { STATUSES, statusStyle, inp } from './ui'
export default function Enquiries() {
  const [rows, setRows] = useState([]); const [filter, setFilter] = useState('All'); const [err, setErr] = useState('')
  const [loading, setLoading] = useState(true); const [del, setDel] = useState(null)
  const load = useCallback(async () => {
    const { data, error } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false })
    if (error) setErr(error.message); else { setRows(data); setErr('') }
    setLoading(false)
  }, [])
  useEffect(() => { load() }, [load])
  async function setStatus(id, status) {
    setRows(r => r.map(x => x.id === id ? { ...x, status } : x))
    const { error } = await supabase.from('contact_messages').update({ status }).eq('id', id)
    if (error) { setErr(error.message); load() }
  }
  async function remove(id) {
    const { error } = await supabase.from('contact_messages').delete().eq('id', id)
    if (error) setErr(error.message); else { setRows(r => r.filter(x => x.id !== id)); setDel(null) }
  }
  const count = s => s === 'All' ? rows.length : rows.filter(r => r.status === s).length
  const shown = filter === 'All' ? rows : rows.filter(r => r.status === filter)
  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {['All', ...STATUSES].map(s => (
          <button key={s} onClick={() => setFilter(s)} className={`rounded-full border px-4 py-1.5 text-sm transition ${filter === s ? 'border-emer bg-emer/15 text-white' : 'border-white/10 hover:border-white/30'}`}>{s} ({count(s)})</button>
        ))}
      </div>
      {err && <p role="alert" className="mb-4 text-red-400">{err}</p>}
      {loading && <p>Loading enquiries...</p>}
      {!loading && shown.length === 0 && <p className="glass p-6">No enquiries here yet. New messages from the contact form appear automatically when you refresh.</p>}
      <div className="space-y-4">
        {shown.map(r => (
          <article key={r.id} className="glass p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold">{r.name}</h3>
                <a className="text-sm text-emer hover:underline" href={`mailto:${r.email}`}>{r.email}</a>
                <p className="mt-1 text-xs">{new Date(r.created_at).toLocaleString()} {r.service && <>&middot; {r.service}</>}</p>
              </div>
              <span className={`rounded-full border px-3 py-1 text-xs ${statusStyle[r.status]}`}>{r.status}</span>
            </div>
            <p className="mt-4 whitespace-pre-wrap break-words text-white/90">{r.message}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-sm">Status
                <select className={`${inp} !w-auto !py-1.5`} value={r.status} onChange={e => setStatus(r.id, e.target.value)}>{STATUSES.map(s => <option key={s} className="bg-char">{s}</option>)}</select>
              </label>
              <a className="btn btn-ghost !px-4 !py-1.5 text-sm" href={`mailto:${r.email}?subject=${encodeURIComponent('Re: your enquiry to YK WEB SOLUTIONS')}`}>Reply by email</a>
              {del === r.id
                ? <span className="flex items-center gap-2 text-sm">Delete this enquiry? <button className="text-red-400 underline" onClick={() => remove(r.id)}>Yes, delete</button><button className="underline" onClick={() => setDel(null)}>Cancel</button></span>
                : <button className="text-sm text-red-400 hover:underline" onClick={() => setDel(r.id)}>Delete</button>}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
