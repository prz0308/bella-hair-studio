import useReveal from '../hooks/useReveal.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import Button from '../components/Button.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import TestimonialCard from '../components/TestimonialCard.jsx'
import BeforeAfterSlider from '../components/BeforeAfterSlider.jsx'
import { IMG, FEATURED_SERVICES, TESTIMONIALS, CONTACT } from '../data/content.js'
import './Home.css'

export default function Home() {
  useDocumentTitle(
    'Bella Hair Studio | Peluquería & Color en Montevideo',
    'Bella Hair Studio — Peluquería boutique especializada en cortes, color, balayage y tratamientos personalizados. Reservá tu turno.'
  )
  const scopeRef = useReveal()

  return (
    <div ref={scopeRef}>
      {/* ============ HERO ============ */}
      <section className="hero">
        <img className="hero__img" src={IMG.hero} alt="Cabello con balayage y movimiento, trabajo profesional de Bella Hair Studio" />
        <div className="hero__scrim" />
        <div className="container hero__content">
          <span className="eyebrow hero__eyebrow">Hair &amp; Beauty Studio</span>
          <h1 className="hero__title">
            Tu cabello.
            <br />
            Tu estilo.
            <br />
            Tu momento.
          </h1>
          <p className="hero__text">
            Creamos looks personalizados que realzan tu estilo y hacen que te sientas increíble.
          </p>
          <div className="hero__actions">
            <Button to="/reservas" variant="solid">Reservar turno</Button>
            <Button to="/servicios" variant="outline" className="btn--on-dark">Descubrir servicios</Button>
          </div>
        </div>
      </section>

      {/* ============ INTRO ============ */}
      <section className="section intro">
        <div className="container intro__grid">
          <div className="intro__text reveal">
            <span className="eyebrow">Bella Hair Studio</span>
            <h2 className="intro__title">Belleza que empieza por sentirte bien.</h2>
            <p className="intro__body">
              En Bella creemos que un buen cambio de look no empieza frente al espejo, sino escuchándote.
              Combinamos técnica, creatividad y asesoramiento personalizado para crear un resultado que
              realmente sea tuyo.
            </p>
            <Button to="/nosotros" variant="ghost">Conocer el estudio →</Button>
          </div>
          <div className="intro__image reveal">
            <img src={IMG.intro} alt="Estilista de Bella Hair Studio trabajando en un color personalizado" />
          </div>
        </div>
      </section>

      {/* ============ SERVICIOS DESTACADOS ============ */}
      <section className="section services-preview">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Nuestros servicios</span>
            <h2>Un look pensado para vos.</h2>
          </div>
          <div className="services-preview__grid">
            {FEATURED_SERVICES.map((s, i) => (
              <ServiceCard key={s.id} index={i + 1} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ ANTES / DESPUÉS ============ */}
      <section className="section before-after">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Resultados reales</span>
            <h2>Antes → Después</h2>
            <p>Deslizá para ver la transformación de cada trabajo.</p>
          </div>
          <div className="before-after__grid">
            {IMG.beforeAfter.map((item) => (
              <BeforeAfterSlider key={item.label} before={item.before} after={item.after} label={item.label} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIOS ============ */}
      <section className="section testimonials">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Testimonios</span>
            <h2>Lo que dicen nuestras clientas.</h2>
          </div>
          <div className="testimonials__grid">
            {TESTIMONIALS.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ INSTAGRAM ============ */}
      <section className="section instagram">
        <div className="container">
          <div className="instagram__head reveal">
            <div>
              <span className="eyebrow">Seguinos en Instagram</span>
              <h2>{CONTACT.instagram}</h2>
            </div>
            <Button href={`https://instagram.com/${CONTACT.instagram.replace('@', '')}`} variant="outline">
              Ver Instagram
            </Button>
          </div>
          <div className="instagram__grid">
            {IMG.instagram.map((src, i) => (
              <a
                className="instagram__item reveal"
                key={i}
                href={`https://instagram.com/${CONTACT.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={src} alt={`Publicación de Instagram de Bella Hair Studio ${i + 1}`} loading="lazy" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA FINAL ============ */}
      <section className="final-cta reveal">
        <div className="container final-cta__inner">
          <h2>¿Lista para tu próximo look?</h2>
          <Button to="/reservas" variant="outline" className="btn--on-dark">Reservar turno</Button>
        </div>
      </section>
    </div>
  )
}
