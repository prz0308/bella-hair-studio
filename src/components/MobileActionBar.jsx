import { CONTACT } from '../data/content.js'
import Button from './Button.jsx'
import './MobileActionBar.css'

export default function MobileActionBar() {
  return (
    <div className="mobile-bar" role="navigation" aria-label="Acciones rápidas">
      <a className="mobile-bar__link" href={`https://wa.me/${CONTACT.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
      <Button to="/reservas" variant="solid" className="mobile-bar__cta">Reservar turno</Button>
    </div>
  )
}
