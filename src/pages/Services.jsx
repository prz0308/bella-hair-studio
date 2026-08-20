import useReveal from '../hooks/useReveal.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import Button from '../components/Button.jsx'
import { SERVICE_CATEGORIES } from '../data/content.js'
import './Services.css'

export default function Services() {
  useDocumentTitle(
    'Servicios | Bella Hair Studio',
    'Conocé todos los servicios de Bella Hair Studio: corte, color, balayage, tratamientos y styling. Precios orientativos y reserva online.'
  )
  const scopeRef = useReveal()

  return (
    <div ref={scopeRef}>
      <header className="page-header">
        <div className="container">
          <span className="eyebrow">Servicios</span>
          <h1>Cada servicio, pensado para tu cabello.</h1>
          <p>Precios orientativos. El valor final se confirma según largo, densidad y estado del cabello.</p>
        </div>
      </header>

      {SERVICE_CATEGORIES.map((cat, ci) => (
        <section className={`section services-cat ${ci % 2 === 1 ? 'services-cat--alt' : ''}`} key={cat.id} id={cat.id}>
          <div className="container">
            <div className="services-cat__head reveal">
              <span className="services-cat__index">{String(ci + 1).padStart(2, '0')}</span>
              <h2>{cat.title}</h2>
            </div>
            <div className="services-cat__list">
              {cat.items.map((item) => (
                <div className="service-row reveal" key={item.name}>
                  <div className="service-row__main">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                  </div>
                  <div className="service-row__meta">
                    <span className="service-row__price">{item.price}</span>
                    <span className="service-row__duration">{item.duration}</span>
                  </div>
                  <Button to="/reservas" variant="outline" className="service-row__cta">Reservar</Button>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="final-cta reveal">
        <div className="container final-cta__inner">
          <h2>¿No sabés cuál elegir?</h2>
          <p className="final-cta__sub">Contanos qué buscás y te ayudamos a encontrar el servicio ideal.</p>
          <Button to="/reservas" variant="outline" className="btn--on-dark">Reservar turno</Button>
        </div>
      </section>
    </div>
  )
}
