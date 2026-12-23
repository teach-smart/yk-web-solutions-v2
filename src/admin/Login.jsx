import { useState } from 'react'
import { supabase } from '../lib/supabase'
import Logo from '../components/Logo'
import { inp } from './ui'
export default function Login() {
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false)
  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr('')
    const f = new FormData(e.currentTarget)
    const { error } = await supabase.auth.signInWithPassword({ email: f.get('email').trim(), password: f.get('password') })
    setBusy(false)
    if (error) setErr('Incorrect email or password.')
  }
  return (
    <div className="flex min-h-screen items-center justify-center px-5">
      <form onSubmit={submit} className="glass w-full max-w-md space-y-4 p-8">
        <Logo />
        <h1 className="pt-4 text-2xl font-bold">Admin sign in</h1>
        <label className="block"><span className="mb-1 block text-sm">Email address</span><input className={inp} type="email" name="email" required autoComplete="username" /></label>
        <label className="block"><span className="mb-1 block text-sm">Password</span><input className={inp} type="password" name="password" required autoComplete="current-password" /></label>
        <button className="btn btn-primary w-full" disabled={busy}>{busy ? 'Signing in...' : 'Sign in'}</button>
        {err && <p role="alert" className="text-red-400">{err}</p>}
      </form>
    </div>
  )
}
