import useReveal from '../hooks/useReveal.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import Button from '../components/Button.jsx'
import { CONTACT } from '../data/content.js'
import './Contact.css'

export default function Contact() {
  useDocumentTitle(
    'Contacto | Bella Hair Studio',
    'Visitá Bella Hair Studio: dirección, horarios, teléfono y redes sociales. Estamos en Montevideo, Uruguay.'
  )
  const scopeRef = useReveal()

  return (
    <div ref={scopeRef}>
      <header className="page-header">
        <div className="container">
          <span className="eyebrow">Contacto</span>
          <h1>Visitanos.</h1>
        </div>
      </header>

      <section className="section contact-section">
        <div className="container contact-section__grid">
          <div className="contact-info reveal">
            <h2>Bella Hair Studio</h2>

            <div className="contact-info__block">
              <span className="contact-info__label">Dirección</span>
              <p>{CONTACT.address1}<br />{CONTACT.address2}</p>
            </div>

            <div className="contact-info__block">
              <span className="contact-info__label">Teléfono</span>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
            </div>

            <div className="contact-info__block">
              <span className="contact-info__label">Email</span>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </div>

            <div className="contact-info__block">
              <span className="contact-info__label">Horarios</span>
              <div className="contact-info__hours">
                {CONTACT.hours.map((h) => (
                  <div key={h.days} className="contact-info__hour-row">
                    <span>{h.days}</span>
                    <span>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="contact-info__socials">
              <Button href={`https://instagram.com/${CONTACT.instagram.replace('@', '')}`} variant="outline">
                Instagram
              </Button>
              <Button href={`https://wa.me/${CONTACT.whatsappNumber}`} variant="solid">
                WhatsApp
              </Button>
            </div>
          </div>

          <div className="contact-map reveal" role="img" aria-label="Ubicación de Bella Hair Studio en el mapa">
            <div className="contact-map__pin">
              <span>✦</span>
              <p>{CONTACT.address1}</p>
              <span className="contact-map__note">{CONTACT.address2}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
