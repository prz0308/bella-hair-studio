import { useState } from 'react'
import Button from './Button.jsx'
import { CONTACT, TIME_SLOTS } from '../data/content.js'
import './BookingForm.css'

const SERVICES = ['Corte', 'Color', 'Balayage', 'Highlights', 'Tratamiento', 'Brushing', 'Peinado']
const STYLISTS = ['Cualquiera', 'Sofía', 'Martina', 'Valentina']

const initialForm = {
  servicio: '',
  profesional: 'Cualquiera',
  fecha: '',
  horario: '',
  nombre: '',
  telefono: '',
  email: '',
  comentarios: '',
}

function todayISO() {
  return new Date().toISOString().split('T')[0]
}

export default function BookingForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    setErrors((err) => ({ ...err, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.servicio) next.servicio = 'Elegí un servicio.'
    if (!form.fecha) next.fecha = 'Elegí una fecha.'
    if (!form.horario) next.horario = 'Elegí un horario.'
    if (!form.nombre.trim()) next.nombre = 'Ingresá tu nombre.'
    if (!form.telefono.trim()) next.telefono = 'Ingresá tu teléfono o WhatsApp.'
    if (!form.email.trim()) next.email = 'Ingresá tu email.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'El email no parece válido.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="booking-success reveal is-visible">
        <span className="booking-success__mark">✓</span>
        <h3>¡Tu solicitud fue recibida!</h3>
        <p>Nos pondremos en contacto para confirmar tu turno.</p>
        <div className="booking-success__actions">
          <Button href={`https://wa.me/${CONTACT.whatsappNumber}`} variant="solid">
            Contactar por WhatsApp
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setForm(initialForm)
              setSubmitted(false)
            }}
          >
            Hacer otra reserva
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <div className="booking-form__grid">
        <div className="field">
          <label htmlFor="servicio">Servicio</label>
          <select id="servicio" value={form.servicio} onChange={update('servicio')} aria-invalid={!!errors.servicio}>
            <option value="">Elegí un servicio</option>
            {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.servicio && <span className="field__error">{errors.servicio}</span>}
        </div>

        <div className="field">
          <label htmlFor="profesional">Profesional</label>
          <select id="profesional" value={form.profesional} onChange={update('profesional')}>
            {STYLISTS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="field">
          <label htmlFor="fecha">Fecha</label>
          <input id="fecha" type="date" min={todayISO()} value={form.fecha} onChange={update('fecha')} aria-invalid={!!errors.fecha} />
          {errors.fecha && <span className="field__error">{errors.fecha}</span>}
        </div>

        <div className="field">
          <label htmlFor="horario">Horario</label>
          <select id="horario" value={form.horario} onChange={update('horario')} aria-invalid={!!errors.horario}>
            <option value="">Elegí un horario</option>
            {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          {errors.horario && <span className="field__error">{errors.horario}</span>}
        </div>

        <div className="field">
          <label htmlFor="nombre">Nombre</label>
          <input id="nombre" type="text" placeholder="Tu nombre completo" value={form.nombre} onChange={update('nombre')} aria-invalid={!!errors.nombre} />
          {errors.nombre && <span className="field__error">{errors.nombre}</span>}
        </div>

        <div className="field">
          <label htmlFor="telefono">Teléfono / WhatsApp</label>
          <input id="telefono" type="tel" placeholder="+598 99 000 000" value={form.telefono} onChange={update('telefono')} aria-invalid={!!errors.telefono} />
          {errors.telefono && <span className="field__error">{errors.telefono}</span>}
        </div>

        <div className="field field--full">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" placeholder="tu@email.com" value={form.email} onChange={update('email')} aria-invalid={!!errors.email} />
          {errors.email && <span className="field__error">{errors.email}</span>}
        </div>

        <div className="field field--full">
          <label htmlFor="comentarios">Comentarios</label>
          <textarea id="comentarios" rows={4} placeholder="Contanos algo más sobre lo que buscás (opcional)" value={form.comentarios} onChange={update('comentarios')} />
        </div>
      </div>

      <div className="booking-form__actions">
        <Button type="submit" variant="solid">Confirmar solicitud</Button>
        <Button href={`https://wa.me/${CONTACT.whatsappNumber}`} variant="outline">Contactar por WhatsApp</Button>
      </div>
    </form>
  )
}
