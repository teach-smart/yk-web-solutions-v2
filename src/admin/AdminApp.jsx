import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import Logo from '../components/Logo'
import Login from './Login'
import Enquiries from './Enquiries'
import { ProjectsManager, ServicesManager, PricingManager } from './Managers'
import { STATUSES } from './ui'
import '../index.css'

const tabs = [['overview', 'Overview'], ['enquiries', 'Enquiries'], ['projects', 'Projects'], ['services', 'Services'], ['pricing', 'Pricing']]

function Overview({ go }) {
  const [c, setC] = useState(null)
  useEffect(() => {
    (async () => {
      const q = t => supabase.from(t).select('id', { count: 'exact', head: true })
      const [m, p, s, l] = await Promise.all([supabase.from('contact_messages').select('status'), q('projects'), q('services'), q('pricing_plans')])
      setC({ st: STATUSES.map(x => (m.data || []).filter(r => r.status === x).length), p: p.count ?? 0, s: s.count ?? 0, l: l.count ?? 0 })
    })()
  }, [])
  if (!c) return <p>Loading...</p>
  const cards = [['New enquiries', c.st[0], 'enquiries'], ['Pending', c.st[1], 'enquiries'], ['Completed', c.st[2], 'enquiries'], ['Projects', c.p, 'projects'], ['Services', c.s, 'services'], ['Pricing plans', c.l, 'pricing']]
  return <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">{cards.map(([l, n, t]) => (
    <button key={l} onClick={() => go(t)} className="glass p-6 text-left transition hover:border-emer/50"><div className="gold-text font-display text-4xl font-bold">{n}</div><div className="mt-2">{l}</div></button>))}</div>
}

export default function AdminApp() {
  const [session, setSession] = useState(undefined); const [ok, setOk] = useState(null)
  const [tab, setTab] = useState('overview'); const [menu, setMenu] = useState(false)
  useEffect(() => {
    document.title = 'Admin | YK WEB SOLUTIONS'
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex,nofollow'; document.head.appendChild(m)
    return () => m.remove()
  }, [])
  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])
  useEffect(() => {
    if (!session) { setOk(null); return }
    supabase.rpc('is_admin').then(({ data, error }) => setOk(!error && data === true))
  }, [session])

  if (!supabase) return <Msg title="Supabase is not connected">Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file, then restart the dev server.</Msg>
  if (session === undefined) return <div className="min-h-screen" />
  if (!session) return <Login />
  if (ok === null) return <div className="min-h-screen" />
  if (!ok) return <Msg title="No admin access">This account is not an administrator. Ask the site owner to add it to the admins table.<button className="btn btn-ghost mt-6" onClick={() => supabase.auth.signOut()}>Sign out</button></Msg>

  const go = t => { setTab(t); setMenu(false) }
  return (
    <div className="min-h-screen">
      <header className="glass fixed inset-x-0 top-0 z-40 flex items-center justify-between !rounded-none px-4 py-3 lg:hidden">
        <Logo />
        <button onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Toggle menu" className="text-white"><svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2"><path d={menu ? 'M5 5l16 16M21 5L5 21' : 'M3 7h20M3 13h20M3 19h20'} /></svg></button>
      </header>
      <aside className={`fixed inset-y-0 left-0 z-30 w-64 border-r border-white/10 bg-char p-5 pt-20 transition-transform lg:translate-x-0 lg:pt-6 ${menu ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="hidden lg:block"><Logo /></div>
        <nav className="mt-6 space-y-1" aria-label="Admin">
          {tabs.map(([id, l]) => <button key={id} onClick={() => go(id)} className={`block w-full rounded-xl px-4 py-2.5 text-left transition ${tab === id ? 'bg-emer/15 text-white' : 'hover:bg-white/5'}`}>{l}</button>)}
        </nav>
        <div className="absolute inset-x-5 bottom-5 space-y-2 text-sm">
          <a className="block hover:text-emer" href="/" target="_blank" rel="noopener noreferrer">View website</a>
          <p className="truncate text-xs text-silver/60">{session.user.email}</p>
          <button className="btn btn-ghost w-full !py-2" onClick={() => supabase.auth.signOut()}>Sign out</button>
        </div>
      </aside>
      <main className="px-4 pb-16 pt-24 lg:ml-64 lg:px-10 lg:pt-10">
        <h1 className="mb-8 text-3xl font-bold">{tabs.find(t => t[0] === tab)[1]}</h1>
        {tab === 'overview' && <Overview go={go} />}
        {tab === 'enquiries' && <Enquiries />}
        {tab === 'projects' && <ProjectsManager />}
        {tab === 'services' && <ServicesManager />}
        {tab === 'pricing' && <PricingManager />}
      </main>
    </div>
  )
}
function Msg({ title, children }) {
  return <div className="flex min-h-screen items-center justify-center px-5"><div className="glass max-w-md p-8"><h1 className="mb-3 text-2xl font-bold">{title}</h1><p>{children}</p></div></div>
}
