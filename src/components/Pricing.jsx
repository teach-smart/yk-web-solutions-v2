import Section from './Section'
import { useContent } from '../lib/content'
export default function Pricing() {
  const { plans } = useContent()
  return (
    <Section id="pricing" title="Pricing plans" intro="Clear starting prices. Every project gets a fixed quote before we begin.">
      <div className="grid gap-6 md:grid-cols-3">
        {plans.map(([n, p, sub, f, hot]) => (
          <div key={n} className={`glass flex flex-col p-8 ${hot ? 'border-gold/60 shadow-[0_0_50px_-10px_rgba(212,175,55,.4)] md:-translate-y-4' : ''}`}>
            <h3 className="text-xl font-semibold">{n}</h3>
            <div className="mt-4 font-display text-4xl font-bold text-white">{p}</div>
            <div className="mt-1 text-sm text-gold">{sub}</div>
            <ul className="my-6 flex-1 space-y-3">{f.map(x => <li key={x} className="flex gap-2"><span className="text-emer">&#10003;</span>{x}</li>)}</ul>
            <a href="#contact" className={`btn ${hot ? 'btn-primary' : 'btn-ghost'}`}>Choose {n}</a>
          </div>
        ))}
      </div>
    </Section>
  )
}
