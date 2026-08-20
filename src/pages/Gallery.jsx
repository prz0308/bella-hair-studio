import useReveal from '../hooks/useReveal.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import GalleryGrid from '../components/GalleryGrid.jsx'
import { IMG } from '../data/content.js'
import './Gallery.css'

export default function Gallery() {
  useDocumentTitle(
    'Galería | Bella Hair Studio',
    'Explorá la galería de Bella Hair Studio: balayage, color, cortes y peinados realizados en el estudio.'
  )
  const scopeRef = useReveal()

  return (
    <div ref={scopeRef}>
      <header className="page-header">
        <div className="container">
          <span className="eyebrow">Galería</span>
          <h1>Trabajos que hablan por sí solos.</h1>
          <p>Una selección editorial de color, cortes y peinados realizados en el estudio.</p>
        </div>
      </header>

      <section className="section gallery-section">
        <div className="container">
          <GalleryGrid images={IMG.gallery} />
        </div>
      </section>
    </div>
  )
}
