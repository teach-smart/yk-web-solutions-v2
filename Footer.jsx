import Logo from './Logo'
import { nav } from '../data'
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/50 backdrop-blur">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
        <div><Logo /><p className="mt-4 text-sm">Your Ideas. Our Digital Solutions.</p></div>
        <ul className="space-y-2 text-sm">{nav.map(([l, id]) => <li key={id}><a className="hover:text-emer" href={`#${id}`}>{l}</a></li>)}</ul>
        <div className="text-sm"><a href="#contact" className="btn btn-primary">Start a project</a></div>
      </div>
      <p className="border-t border-white/5 py-5 text-center text-xs">&copy; {new Date().getFullYear()} YK WEB SOLUTIONS. All rights reserved.</p>
    </footer>
  )
}
