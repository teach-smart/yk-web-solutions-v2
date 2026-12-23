import Section from './Section'
import { reviews } from '../data'
export default function Testimonials() {
  return (
    <Section id="testimonials" title="What clients say">
      <div className="grid gap-6 md:grid-cols-3">
        {reviews.map(([q, n, r]) => (
          <figure key={n} className="glass p-7">
            <blockquote className="text-lg leading-relaxed text-white">&ldquo;{q}&rdquo;</blockquote>
            <figcaption className="mt-5 text-sm"><span className="font-semibold text-gold">{n}</span>, {r}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
