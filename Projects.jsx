import { motion } from 'framer-motion'
import Section from './Section'
import { useContent } from '../lib/content'
export default function Projects() {
  const { projects } = useContent()
  return (
    <Section id="projects" title="Featured projects" intro="A selection of the systems and sites we have shipped.">
      {projects.length === 0 && <p>New projects are being added. Check back soon.</p>}
      <div className="grid gap-6 md:grid-cols-2" style={{ perspective: 1000 }}>
        {projects.map(([t, k, d, g, img, url]) => (
          <motion.article key={t} whileHover={{ rotateX: 3, rotateY: -3, y: -6 }} transition={{ type: 'spring', stiffness: 200 }} className="glass overflow-hidden">
            <div className={`h-44 bg-gradient-to-br ${g} flex items-end bg-cover bg-center p-5`} style={img ? { backgroundImage: `linear-gradient(to top, rgba(0,0,0,.65), transparent), url("${img}")` } : undefined}>
              <span className="rounded-full bg-black/50 px-3 py-1 text-xs text-gold">{k}</span>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-silver/80">{d}</p>
              {url && <a href={url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-emer hover:underline">Visit live site</a>}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}
