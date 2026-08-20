import { useCallback, useRef, useState } from 'react'
import './BeforeAfterSlider.css'

export default function BeforeAfterSlider({ before, after, label }) {
  const [pos, setPos] = useState(50)
  const trackRef = useRef(null)
  const dragging = useRef(false)

  const setFromClientX = useCallback((clientX) => {
    const el = trackRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.min(100, Math.max(0, pct)))
  }, [])

  const onPointerDown = (e) => {
    dragging.current = true
    setFromClientX(e.clientX)
    e.target.setPointerCapture?.(e.pointerId)
  }
  const onPointerMove = (e) => {
    if (!dragging.current) return
    setFromClientX(e.clientX)
  }
  const onPointerUp = () => { dragging.current = false }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 4))
    if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 4))
  }

  return (
    <div className="ba-slider reveal">
      <div
        className="ba-slider__track"
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <img className="ba-slider__img ba-slider__img--after" src={after} alt={`${label} — después`} draggable={false} />
        <div className="ba-slider__before-wrap" style={{ width: `${pos}%` }}>
          <img
            className="ba-slider__img ba-slider__img--before"
            src={before}
            alt={`${label} — antes`}
            draggable={false}
            style={{ width: `${pos === 0 ? 0 : 10000 / pos}%` }}
          />
        </div>

        <span className="ba-slider__tag ba-slider__tag--before">Antes</span>
        <span className="ba-slider__tag ba-slider__tag--after">Después</span>

        <div
          className="ba-slider__handle"
          style={{ left: `${pos}%` }}
          role="slider"
          tabIndex={0}
          aria-label={`Comparar antes y después: ${label}`}
          aria-valuenow={Math.round(pos)}
          aria-valuemin={0}
          aria-valuemax={100}
          onKeyDown={onKeyDown}
        >
          <span className="ba-slider__handle-grip">↔</span>
        </div>
      </div>
      <span className="ba-slider__label">{label}</span>
    </div>
  )
}
