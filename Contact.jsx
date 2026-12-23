import { useState } from 'react'
import Section from './Section'
import { supabase } from '../lib/supabase'
import { useContent } from '../lib/content'
const field = 'w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white placeholder:text-silver/50 focus:border-emer focus:outline-none'
export default function Contact() {
  const { services } = useContent()
  const [status, setStatus] = useState({ s: 'idle', m: '' })
  async function submit(e) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    if (f.get('website')) return // honeypot
    const row = { name: f.get('name').trim(), email: f.get('email').trim(), service: f.get('service'), message: f.get('message').trim() }
    setStatus({ s: 'loading', m: '' })
    if (!supabase) {
      const mail = import.meta.env.VITE_CONTACT_EMAIL || 'hello@ykwebsolutions.com'
      window.location.href = `mailto:${mail}?subject=${encodeURIComponent('Enquiry: ' + row.service)}&body=${encodeURIComponent(`${row.message}\n\n${row.name} (${row.email})`)}`
      return setStatus({ s: 'ok', m: 'Your email app has opened with your message ready to send.' })
    }
    const { error } = await supabase.from('contact_messages').insert(row)
    if (error) return setStatus({ s: 'err', m: 'Your message could not be sent. Check your connection and try again.' })
    e.target.reset()
    setStatus({ s: 'ok', m: 'Thank you. Your message has been sent and we will reply within one business day.' })
  }
  return (
    <Section id="contact" title="Tell us about your project" intro="Share a few details and we will reply within one business day.">
      <form onSubmit={submit} className="glass mx-auto max-w-2xl space-y-4 p-8">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block"><span className="mb-1 block text-sm">Your name</span><input className={field} name="name" required minLength={2} maxLength={120} autoComplete="name" /></label>
          <label className="block"><span className="mb-1 block text-sm">Email address</span><input className={field} type="email" name="email" required maxLength={200} autoComplete="email" /></label>
        </div>
        <label className="block"><span className="mb-1 block text-sm">Service</span>
          <select className={field} name="service">{services.map(([t]) => <option key={t} className="bg-char">{t}</option>)}</select></label>
        <label className="block"><span className="mb-1 block text-sm">Project details</span><textarea className={field} name="message" rows={5} required minLength={10} maxLength={4000} /></label>
        <button className="btn btn-primary w-full" disabled={status.s === 'loading'}>{status.s === 'loading' ? 'Sending...' : 'Send message'}</button>
        {status.m && <p role="status" className={status.s === 'ok' ? 'text-emer' : 'text-red-400'}>{status.m}</p>}
      </form>
    </Section>
  )
}
