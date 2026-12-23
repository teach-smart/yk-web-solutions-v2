import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import { services as ds, projects as dp, plans as dpl } from '../data'

export const GRADIENTS = {
  emerald: 'from-emerald-500/40 to-emerald-900/20',
  gold: 'from-yellow-500/30 to-emerald-900/20',
  silver: 'from-slate-300/30 to-emerald-900/20',
  mint: 'from-emerald-400/30 to-yellow-900/20',
}
const fallback = { services: ds, projects: dp, plans: dpl }
let cache
function load() {
  if (!cache) cache = (async () => {
    if (!supabase) return null
    try {
      const [s, p, l] = await Promise.all([
        supabase.from('services').select('*').order('sort_order').order('created_at'),
        supabase.from('projects').select('*').order('sort_order').order('created_at'),
        supabase.from('pricing_plans').select('*').order('sort_order').order('created_at'),
      ])
      if (s.error || p.error || l.error) return null
      return {
        services: s.data.map(r => [r.title, r.description]),
        projects: p.data.map(r => [r.title, r.category, r.description, GRADIENTS[r.gradient] || GRADIENTS.emerald, r.image_url, r.live_url]),
        plans: l.data.map(r => [r.name, r.price, r.subtitle, r.features, r.highlighted]),
      }
    } catch { return null }
  })()
  return cache
}
// Live content from Supabase; falls back to built-in sample content if the database is unreachable.
export function useContent() {
  const [c, setC] = useState(fallback)
  useEffect(() => { let on = true; load().then(r => { if (on && r) setC(r) }); return () => { on = false } }, [])
  return c
}
