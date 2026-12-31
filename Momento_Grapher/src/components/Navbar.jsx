import { useEffect, useState } from 'react'
import logo from '../assets/momento-grapher-logo.png'
import './Navbar.css'

const links = [
  { label: 'Home', to: '#home' },
  { label: 'About', to: '#about' },
  { label: 'Portfolio', to: '#portfolio' },
  { label: 'Contact Us', to: '#contact' },
]

function Navbar({
  homePath = '',
  showBrandName = false,
  showBrandByline = false,
  showNavLinks = true,
}) {
  const [activeSection, setActiveSection] = useState(homePath ? '' : 'home')

  useEffect(() => {
    const sections = links
      .map(({ to }) => document.getElementById(to.slice(1)))
      .filter(Boolean)

    if (!sections.length) {
      return
    }

    let sectionObserver

    const observeSections = () => {
      sectionObserver?.disconnect()
      const verticalInset = Math.round(window.innerHeight * 0.4)
      sectionObserver = new IntersectionObserver(
        (entries) => {
          const visibleSection = entries
            .filter((entry) => entry.isIntersecting)
            .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0]

          if (visibleSection) {
            const sectionId = visibleSection.target.id
            setActiveSection(sectionId)

            if (window.location.hash !== `#${sectionId}`) {
              window.history.replaceState(window.history.state, '', `#${sectionId}`)
            }
          }
        },
        { rootMargin: `-${verticalInset}px 0px -${verticalInset}px 0px` },
      )
      sections.forEach((section) => sectionObserver.observe(section))
    }

    observeSections()
    window.addEventListener('resize', observeSections)

    return () => {
      sectionObserver?.disconnect()
      window.removeEventListener('resize', observeSections)
    }
  }, [])

  return (
    <header className={`site-header${showBrandName && !showNavLinks ? ' site-header--brand-center' : ''}`}>
      <a
        className={`site-brand${showBrandName ? ' site-brand--with-name' : ''}`}
        href={`${homePath}#home`}
        aria-label="The Momento Grapher home"
      >
        <img src={logo} alt="The Momento Grapher" />
        {showBrandName && (
          <span className="site-brand-copy">
            <span className="site-brand-name">The Momento Grapher</span>
            {showBrandByline && <span className="site-brand-byline">By Shreyas</span>}
          </span>
        )}
      </a>
      {showNavLinks && (
        <nav className="site-nav" aria-label="Main navigation">
          {links.map(({ label, to }) => {
            const isActive = activeSection === to.slice(1)
            return (
              <a
                key={to}
                className={`site-nav-link${isActive ? ' active' : ''}`}
                href={`${homePath}${to}`}
                aria-current={isActive ? 'location' : undefined}
              >
                {label}
              </a>
            )
          })}
        </nav>
      )}
    </header>
  )
}

export default Navbar
