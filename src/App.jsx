import { useEffect, useRef } from 'react'
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Process from './sections/Process'
import Experience from './sections/Experience'
import Internship from './sections/Internship'
import Education from './sections/Education'
import Accomplishments from './sections/Accomplishments'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import './App.css'

const envMap = {
  home: 'home',
  about: 'about',
  skills: 'skills',
  projects: 'projects',
  process: 'skills',
  experience: 'experience',
  internship: 'experience',
  education: 'education',
  accomplishments: 'accomplishments',
  contact: 'contact',
}

export default function App() {
  const spotlightRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const el = spotlightRef.current
    if (reduced || !canHover || !el) return undefined

    let raf = 0
    const onMove = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const px = ((e.clientX / window.innerWidth) - 0.5) * 2
        const py = ((e.clientY / window.innerHeight) - 0.5) * 2
        el.style.opacity = '1'
        el.style.transform = `translate(-50%, -50%) translate3d(${e.clientX}px, ${e.clientY}px, 0)`
        document.documentElement.style.setProperty('--px', px.toFixed(3))
        document.documentElement.style.setProperty('--py', py.toFixed(3))
      })
    }
    const onLeave = () => {
      el.style.opacity = '0'
      document.documentElement.style.setProperty('--px', '0')
      document.documentElement.style.setProperty('--py', '0')
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    const targets = document.querySelectorAll('main section[id]')
    const apply = (id) => {
      document.body.dataset.env = envMap[id] || 'home'
    }
    apply('home')
    if (typeof IntersectionObserver === 'undefined' || !targets.length) return undefined

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) apply(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 },
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const targets = document.querySelectorAll('[data-reveal]')

    if (reduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-revealed'))
      return undefined
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <div className="env-layers" aria-hidden="true">
        <div className="env-layer env-home" />
        <div className="env-layer env-about" />
        <div className="env-layer env-skills" />
        <div className="env-layer env-projects" />
        <div className="env-layer env-experience" />
        <div className="env-layer env-education" />
        <div className="env-layer env-accomplishments" />
        <div className="env-layer env-contact" />
      </div>

      <div className="bg-orbs" aria-hidden="true">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="orb orb-3" />
        <span className="orb orb-4" />
      </div>

      <div className="spatial-layer" aria-hidden="true">
        <span className="spatial-shape shape-1" />
        <span className="spatial-shape shape-2" />
        <span className="spatial-shape shape-3" />
        <span className="spatial-shape shape-4" />
        <span className="spatial-shape shape-5" />
      </div>

      <div className="spotlight" ref={spotlightRef} aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Process />
        <Experience />
        <Internship />
        <Education />
        <Accomplishments />
        <Contact />
      </main>

      <Footer />
    </>
  )
}