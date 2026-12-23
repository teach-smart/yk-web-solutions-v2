import Section from './Section'
import { useContent } from '../lib/content'
export default function Services() {
  const { services } = useContent()
  return (
    <Section id="services" title="Everything you need to get online and grow." intro="Six services, one team, from the first sketch to launch day.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(([t, d]) => (
          <article key={t} className="glass group p-7 transition hover:border-emer/50 hover:shadow-[0_0_40px_-10px_rgba(16,185,129,.5)]">
            <div className="mb-5 h-1 w-12 rounded bg-gradient-to-r from-emer to-gold transition-all group-hover:w-24" />
            <h3 className="text-xl font-semibold">{t}</h3>
            <p className="mt-3 text-silver/80">{d}</p>
            <a href="#contact" className="mt-5 inline-block text-sm font-semibold text-emer hover:underline">Ask about this service</a>
          </article>
        ))}
      </div>
    </Section>
  )
}
