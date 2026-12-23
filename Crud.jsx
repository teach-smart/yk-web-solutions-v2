import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { inp } from './ui'
// Generic admin manager: list + add + edit + delete for one table.
export default function Crud({ table, noun, fields, blank, summary }) {
  const [rows, setRows] = useState([]); const [edit, setEdit] = useState(null); const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false); const [del, setDel] = useState(null); const [loading, setLoading] = useState(true)
  const load = useCallback(async () => {
    const { data, error } = await supabase.from(table).select('*').order('sort_order').order('created_at')
    if (error) setErr(error.message); else { setRows(data); setErr('') }
    setLoading(false)
  }, [table])
  useEffect(() => { load() }, [load])
  const open = row => setEdit(Object.fromEntries(Object.entries(row).map(([k, v]) => [k, Array.isArray(v) ? v.join('\n') : v ?? ''])))
  const set = (k, v) => setEdit(e => ({ ...e, [k]: v }))
  async function save(e) {
    e.preventDefault(); setBusy(true); setErr('')
    const p = {}
    for (const f of fields) {
      let v = edit[f.key]
      if (f.type === 'number') v = Number(v) || 0
      else if (f.type === 'list') v = String(v || '').split('\n').map(s => s.trim()).filter(Boolean)
      else if (f.type === 'bool') v = !!v
      else { v = String(v ?? '').trim(); if (!v && !f.required) v = null }
      p[f.key] = v
    }
    const { error } = edit.id ? await supabase.from(table).update(p).eq('id', edit.id) : await supabase.from(table).insert(p)
    setBusy(false)
    if (error) return setErr(error.message)
    setEdit(null); load()
  }
  async function remove(id) {
    const { error } = await supabase.from(table).delete().eq('id', id)
    if (error) setErr(error.message); else { setDel(null); load() }
  }
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <p>{rows.length} {noun}{rows.length === 1 ? '' : 's'}</p>
        <button className="btn btn-primary !py-2" onClick={() => { setErr(''); open(blank) }}>Add {noun}</button>
      </div>
      {err && <p role="alert" className="mb-4 text-red-400">{err}</p>}
      {loading && <p>Loading...</p>}
      <div className="space-y-3">
        {rows.map(r => {
          const [title, sub, live] = summary(r)
          return (
            <article key={r.id} className="glass flex flex-wrap items-center justify-between gap-4 p-5">
              <div className="min-w-0 flex-1">
                <h3 className="flex flex-wrap items-center gap-2 text-lg font-semibold">{title}
                  <span className={`rounded-full border px-2 py-0.5 text-xs font-normal ${live ? 'border-emer/40 text-emer' : 'border-white/20 text-silver/70'}`}>{live ? 'Visible' : 'Hidden'}</span></h3>
                <p className="mt-1 text-sm text-silver/80">{sub}</p>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <button className="text-emer hover:underline" onClick={() => { setErr(''); open(r) }}>Edit</button>
                {del === r.id
                  ? <span className="flex gap-2"><button className="text-red-400 underline" onClick={() => remove(r.id)}>Confirm delete</button><button className="underline" onClick={() => setDel(null)}>Cancel</button></span>
                  : <button className="text-red-400 hover:underline" onClick={() => setDel(r.id)}>Delete</button>}
              </div>
            </article>
          )
        })}
      </div>
      {edit && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-6" role="dialog" aria-modal="true">
          <form onSubmit={save} className="glass max-h-[92vh] w-full max-w-xl space-y-4 overflow-y-auto !bg-char/95 p-6">
            <h2 className="text-xl font-bold">{edit.id ? 'Edit' : 'Add'} {noun}</h2>
            {fields.map(f => (
              <label key={f.key} className={`block ${f.type === 'bool' ? 'flex items-center gap-3' : ''}`}>
                <span className={f.type === 'bool' ? 'order-2' : 'mb-1 block text-sm'}>{f.label}{f.hint && <span className="text-silver/60"> ({f.hint})</span>}</span>
                {f.type === 'textarea' || f.type === 'list' ? <textarea className={inp} rows={f.type === 'list' ? 6 : 3} required={f.required} value={edit[f.key] ?? ''} onChange={e => set(f.key, e.target.value)} />
                  : f.type === 'bool' ? <input type="checkbox" className="h-5 w-5 accent-emerald-500" checked={!!edit[f.key]} onChange={e => set(f.key, e.target.checked)} />
                  : f.type === 'select' ? <select className={inp} value={edit[f.key]} onChange={e => set(f.key, e.target.value)}>{f.options.map(o => <option key={o} className="bg-char">{o}</option>)}</select>
                  : <input className={inp} type={f.type === 'number' ? 'number' : f.type === 'url' ? 'url' : 'text'} required={f.required} value={edit[f.key] ?? ''} onChange={e => set(f.key, e.target.value)} />}
              </label>
            ))}
            {err && <p role="alert" className="text-red-400">{err}</p>}
            <div className="flex gap-3"><button className="btn btn-primary flex-1" disabled={busy}>{busy ? 'Saving...' : 'Save'}</button><button type="button" className="btn btn-ghost" onClick={() => setEdit(null)}>Cancel</button></div>
          </form>
        </div>
      )}
    </div>
  )
}
