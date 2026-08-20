import useReveal from '../hooks/useReveal.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import Button from '../components/Button.jsx'
import { IMG, VALUES, TEAM } from '../data/content.js'
import './About.css'

export default function About() {
  useDocumentTitle(
    'Nosotros | Bella Hair Studio',
    'Conocé la filosofía y el equipo de Bella Hair Studio: atención personalizada, técnica profesional y resultados naturales.'
  )
  const scopeRef = useReveal()

  return (
    <div ref={scopeRef}>
      <header className="page-header">
        <div className="container">
          <span className="eyebrow">Nosotros</span>
          <h1>Más que un cambio de look.</h1>
        </div>
      </header>

      <section className="section about-philosophy">
        <div className="container about-philosophy__grid">
          <p className="about-philosophy__quote reveal">
            “Cada cabello tiene su propia historia. Nuestro trabajo consiste en entenderla, potenciarla
            y encontrar el estilo que mejor se adapte a vos.”
          </p>
          <div className="about-philosophy__image reveal">
            <img src={IMG.salonInterior} alt="Interior boutique de Bella Hair Studio" />
          </div>
        </div>
      </section>

      <section className="section about-values">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Nuestros valores</span>
            <h2>Lo que guía cada visita.</h2>
          </div>
          <div className="about-values__grid">
            {VALUES.map((v, i) => (
              <div className="value-card reveal" key={v.title}>
                <span className="value-card__index">{String(i + 1).padStart(2, '0')}</span>
                <h3>{v.title}</h3>
                <p>{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-team">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">El equipo</span>
            <h2>Las manos detrás de cada look.</h2>
          </div>
          <div className="about-team__grid">
            {TEAM.map((member) => (
              <div className="team-card reveal" key={member.name}>
                <div className="team-card__photo">
                  <img src={member.photo} alt={`${member.name}, ${member.role} en Bella Hair Studio`} />
                </div>
                <h3>{member.name}</h3>
                <span className="team-card__role">{member.role}</span>
                <p>{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta reveal">
        <div className="container final-cta__inner">
          <h2>Vení a conocer el estudio.</h2>
          <Button to="/reservas" variant="outline" className="btn--on-dark">Reservar turno</Button>
        </div>
      </section>
    </div>
  )
}
