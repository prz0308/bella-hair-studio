import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Button from './Button.jsx'
import './Navbar.css'

const LINKS = [
  { to: '/', label: 'Inicio' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/galeria', label: 'Galería' },
  { to: '/reservas', label: 'Reservas' },
  { to: '/contacto', label: 'Contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const transparentHero = isHome && !scrolled && !open

  return (
    <header className={`navbar ${transparentHero ? 'navbar--transparent' : 'navbar--solid'}`}>
      <div className="container navbar__inner">
        <NavLink to="/" className="navbar__logo" aria-label="Bella Hair Studio — inicio">
          <span className="navbar__logo-main">BELLA</span>
          <span className="navbar__logo-sub">HAIR STUDIO</span>
        </NavLink>

        <nav className="navbar__links" aria-label="Navegación principal">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__cta">
          <Button to="/reservas" variant="solid">Reservar turno</Button>
        </div>

        <button
          className={`navbar__burger ${open ? 'navbar__burger--open' : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`navbar__mobile ${open ? 'navbar__mobile--open' : ''}`}>
        <nav aria-label="Navegación móvil">
          {LINKS.map((l, i) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className="navbar__mobile-link"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <Button to="/reservas" variant="solid" className="navbar__mobile-cta">Reservar turno</Button>
      </div>
    </header>
  )
}
