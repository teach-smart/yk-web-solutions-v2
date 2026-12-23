import { motion } from 'framer-motion'
export default function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-24">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
        <h2 className="max-w-2xl text-3xl font-bold md:text-5xl">{title}</h2>
        {intro && <p className="mt-4 max-w-xl text-silver/80">{intro}</p>}
        <div className="mt-12">{children}</div>
      </motion.div>
    </section>
  )
}
