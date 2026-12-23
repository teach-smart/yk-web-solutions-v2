import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import WhyUs from './components/WhyUs'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
const Scene = lazy(() => import('./components/Scene'))
export default function App() {
  return (
    <>
      <Suspense fallback={<div className="fixed inset-0 -z-10 bg-ink" />}><Scene /></Suspense>
      <Navbar />
      <main><Hero /><About /><Services /><Projects /><WhyUs /><Pricing /><Testimonials /><Contact /></main>
      <Footer />
    </>
  )
}
