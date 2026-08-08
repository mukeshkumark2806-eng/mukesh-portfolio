import { useEffect, useState } from 'react'
import { navLinks, siteInfo } from '../data/siteData'
import { Menu, X, Sparkles, Download } from 'lucide-react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled(y > 24)
        const max = document.documentElement.scrollHeight - window.innerHeight
        setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean)
    if (!sections.length) return undefined

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    sections.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <nav className="navbar-inner container">
          <a href="#home" className="navbar-logo" onClick={() => setMenuOpen(false)}>
            <span className="logo-badge">
              <Sparkles size={14} className="logo-sparkle" />
            </span>
            <span className="logo-text">{siteInfo.logo}</span>
          </a>

          <ul className={`navbar-menu ${menuOpen ? 'is-open' : ''}`}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={active === link.href ? 'is-active' : ''}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                  {active === link.href && (
                    <span className="nav-active-pill" aria-hidden="true" />
                  )}
                </a>
              </li>
            ))}
            <li className="navbar-mobile-action">
              <a
                href="/resume.pdf"
                download="K_Mukesh_Kumar_Resume.pdf"
                className="btn btn-primary btn-sm"
              >
                <Download size={14} /> Resume
              </a>
            </li>
          </ul>

          <div className="navbar-actions">
            <a
              href="/resume.pdf"
              download="K_Mukesh_Kumar_Resume.pdf"
              className="btn btn-outline btn-sm navbar-resume-btn"
            >
              <Download size={14} /> Resume
            </a>

            <button
              type="button"
              className="navbar-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>
    </>
  )
}
