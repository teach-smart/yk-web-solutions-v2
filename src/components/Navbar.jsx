import { useState } from 'react'
import Logo from './Logo'
import { nav } from '../data'
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4">
      <nav className="glass mx-auto flex max-w-6xl items-center justify-between px-5 py-3" aria-label="Main">
        <Logo />
        <ul className="hidden items-center gap-8 md:flex">
          {nav.map(([l, id]) => <li key={id}><a className="text-sm hover:text-emer transition" href={`#${id}`}>{l}</a></li>)}
        </ul>
        <a href="#contact" className="btn btn-primary hidden !py-2 text-sm md:inline-flex">Get started</a>
        <button className="md:hidden text-white" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2"><path d={open ? 'M5 5l16 16M21 5L5 21' : 'M3 7h20M3 13h20M3 19h20'} /></svg>
        </button>
      </nav>
      {open && (
        <ul className="glass mx-auto mt-2 max-w-6xl p-4 md:hidden">
          {nav.map(([l, id]) => <li key={id}><a onClick={() => setOpen(false)} className="block py-3 text-white" href={`#${id}`}>{l}</a></li>)}
          <li><a onClick={() => setOpen(false)} href="#contact" className="btn btn-primary mt-2 w-full">Get started</a></li>
        </ul>
      )}
    </header>
  )
}
