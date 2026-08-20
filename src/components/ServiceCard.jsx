import Button from './Button.jsx'
import './ServiceCard.css'

export default function ServiceCard({ index, name, description, price, duration }) {
  return (
    <article className="service-card reveal">
      <span className="service-card__index">{String(index).padStart(2, '0')}</span>
      <h3 className="service-card__name">{name}</h3>
      <p className="service-card__desc">{description}</p>
      <div className="service-card__meta">
        <span>{price}</span>
        <span className="service-card__dot">·</span>
        <span>{duration}</span>
      </div>
      <Button to="/reservas" variant="ghost" className="service-card__cta">Ver servicio →</Button>
    </article>
  )
}
