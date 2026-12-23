import Section from './Section'
const stats = [['50+', 'Projects delivered'], ['5 yrs', 'Building for the web'], ['100%', 'Responsive builds']]
export default function About() {
  return (
    <Section id="about" title="A small studio with an international standard.">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 text-lg leading-relaxed">
          <p>YK WEB SOLUTIONS turns business ideas into fast, polished websites and web applications. We design, build and launch every project ourselves, so you always deal with the people doing the work.</p>
          <p>From a first company website to a full school management system, we focus on clear design, solid engineering and results you can measure.</p>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {stats.map(([n, l]) => <div key={l} className="glass p-5 text-center"><div className="gold-text font-display text-3xl font-bold">{n}</div><div className="mt-2 text-sm">{l}</div></div>)}
        </div>
      </div>
    </Section>
  )
}
