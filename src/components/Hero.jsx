import { motion } from 'framer-motion'
export default function Hero() {
  return (
    <section id="top" className="flex min-h-screen items-center justify-center px-5 pt-24 text-center">
      <div className="max-w-4xl">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="gold-text mb-6 font-display text-lg font-semibold">Your Ideas. Our Digital Solutions.</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-8xl [text-shadow:0_0_60px_rgba(16,185,129,.35)]">
          WE BUILD DIGITAL EXPERIENCES
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mx-auto mt-6 max-w-xl text-lg text-silver">Transforming Ideas Into Powerful Digital Solutions.</motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a href="#services" className="btn btn-primary">Explore Services</a>
          <a href="#contact" className="btn btn-ghost">Get Started</a>
        </motion.div>
      </div>
    </section>
  )
}
