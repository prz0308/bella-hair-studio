import useReveal from '../hooks/useReveal.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import BookingForm from '../components/BookingForm.jsx'
import { CONTACT } from '../data/content.js'
import './Booking.css'

export default function Booking() {
  useDocumentTitle(
    'Reservas | Bella Hair Studio',
    'Reservá tu turno en Bella Hair Studio. Elegí servicio, profesional, fecha y horario en minutos.'
  )
  const scopeRef = useReveal()

  return (
    <div ref={scopeRef}>
      <header className="page-header">
        <div className="container">
          <span className="eyebrow">Reservas</span>
          <h1>Tu próximo look empieza acá.</h1>
          <p>Elegí tu servicio y encontrá el momento perfecto para vos.</p>
        </div>
      </header>

      <section className="section booking-section">
        <div className="container booking-section__grid">
          <div className="booking-section__form reveal">
            <BookingForm />
          </div>

          <aside className="booking-section__info reveal">
            <h2>¿Preferís coordinar por WhatsApp?</h2>
            <p>Escribinos y te ayudamos a encontrar el horario ideal para tu próxima visita.</p>
            <a className="booking-section__phone" href={`https://wa.me/${CONTACT.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
              {CONTACT.phone}
            </a>
            <div className="booking-section__hours">
              {CONTACT.hours.map((h) => (
                <div key={h.days} className="booking-section__hour-row">
                  <span>{h.days}</span>
                  <span>{h.time}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
