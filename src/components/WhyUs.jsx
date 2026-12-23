import Section from './Section'
import { why } from '../data'
export default function WhyUs() {
  return (
    <Section id="why" title="Why businesses choose YK WEB SOLUTIONS">
      <div className="grid gap-5 sm:grid-cols-2">
        {why.map(([t, d]) => (
          <div key={t} className="glass flex gap-4 p-6">
            <svg className="mt-1 shrink-0 text-emer" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M4 13l5 5L20 6" /></svg>
            <div><h3 className="text-lg font-semibold">{t}</h3><p className="mt-1 text-silver/80">{d}</p></div>
          </div>
        ))}
      </div>
    </Section>
  )
}
