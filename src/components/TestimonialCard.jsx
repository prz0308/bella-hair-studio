import './TestimonialCard.css'

export default function TestimonialCard({ name, detail, rating = 5, quote }) {
  return (
    <figure className="testimonial reveal">
      <div className="testimonial__stars" aria-label={`${rating} de 5 estrellas`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className={i < rating ? 'is-filled' : ''}>✦</span>
        ))}
      </div>
      <blockquote className="testimonial__quote">“{quote}”</blockquote>
      <figcaption className="testimonial__meta">
        <span className="testimonial__name">{name}</span>
        {detail && <span className="testimonial__detail">{detail}</span>}
      </figcaption>
    </figure>
  )
}
