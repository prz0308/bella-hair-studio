import { Link } from 'react-router-dom'
import { CONTACT } from '../data/content.js'
import './Footer.css'

const LINKS = [
  { to: '/', label: 'Inicio' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/galeria', label: 'Galería' },
  { to: '/reservas', label: 'Reservas' },
  { to: '/contacto', label: 'Contacto' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">BELLA HAIR STUDIO</span>
          <p className="footer__tagline">Tu cabello. Tu estilo. Tu momento.</p>
        </div>

        <div className="footer__col">
          <span className="footer__heading">Navegación</span>
          <ul>
            {LINKS.map((l) => (
              <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <span className="footer__heading">Contacto</span>
          <ul>
            <li><a href={`https://instagram.com/${CONTACT.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href={`https://wa.me/${CONTACT.whatsappNumber}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© 2026 Bella Hair Studio</span>
        <span className="footer__address">{CONTACT.address1}, {CONTACT.address2}</span>
      </div>
    </footer>
  )
}
