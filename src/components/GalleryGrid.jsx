import './GalleryGrid.css'

const LABELS = [
  { title: 'BALAYAGE', subtitle: 'Técnica personalizada' },
  { title: 'RUBIO FRÍO', subtitle: 'Color a medida' },
  { title: 'MORENA', subtitle: 'Brillo natural' },
  { title: 'CORTE BOB', subtitle: 'Líneas precisas' },
  { title: 'PEINADO', subtitle: 'Ocasiones especiales' },
  { title: 'DETALLE', subtitle: 'Textura y movimiento' },
  { title: 'SALÓN', subtitle: 'Bella Hair Studio' },
  { title: 'BABYLIGHTS', subtitle: 'Efecto sutil' },
  { title: 'STYLING', subtitle: 'Trabajo en proceso' },
]

export default function GalleryGrid({ images }) {
  return (
    <div className="gallery-grid">
      {images.map((src, i) => {
        const label = LABELS[i % LABELS.length]
        return (
          <figure className="gallery-grid__item reveal" key={i}>
            <img src={src} alt={`${label.title} — ${label.subtitle}, Bella Hair Studio`} loading="lazy" />
            <figcaption>
              <span className="gallery-grid__title">{label.title}</span>
              <span className="gallery-grid__subtitle">{label.subtitle}</span>
            </figcaption>
          </figure>
        )
      })}
    </div>
  )
}
