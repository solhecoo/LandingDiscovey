import { useState } from 'react'
import type { FormEvent } from 'react'
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import Section from './ui/Section'
import { contact } from '../data/content'
import './Contact.css'

interface FormState {
  name: string
  email: string
  phone: string
  project: string
  message: string
}

const empty: FormState = { name: '', email: '', phone: '', project: '', message: '' }

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const [form, setForm] = useState<FormState>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})

  const update = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const validate = (): boolean => {
    const next: typeof errors = {}
    if (!form.name.trim()) next.name = 'Ingresá tu nombre'
    if (!emailRe.test(form.email)) next.email = 'Email inválido'
    if (!form.message.trim()) next.message = 'Escribí un mensaje'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    // TODO(backend): conectar a un endpoint o servicio (Formspree, Resend, etc.).
    // Por ahora, sin simular un envío exitoso: abrimos el cliente de correo del usuario.
    const subject = encodeURIComponent(`Consulta inmobiliaria — ${form.name}`)
    const body = encodeURIComponent(
      `Nombre: ${form.name}\nEmail: ${form.email}\nTeléfono: ${form.phone}\n` +
        `Proyecto de interés: ${form.project || '—'}\n\n${form.message}`,
    )
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
  }

  return (
    <Section id="contacto" className="contact">
      <div className="container contact-grid">
        <div className="contact-info">
          <span className="eyebrow">{contact.eyebrow}</span>
          <h2 className="section-title">{contact.title}</h2>
          <p className="section-lead">
            Dejanos tus datos y un asesor se pondrá en contacto con vos.
          </p>

          <ul className="contact-details">
            <li>
              <MapPin size={18} /> <span>{contact.address}</span>
            </li>
            <li>
              <Phone size={18} /> <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
            </li>
            <li>
              <Mail size={18} /> <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <Clock size={18} /> <span>{contact.hours}</span>
            </li>
          </ul>

          <div className="contact-media">
            <img src={contact.image} alt="Inversión inmobiliaria" loading="lazy" />
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="name">Nombre</label>
            <input id="name" type="text" value={form.name} onChange={update('name')} />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" value={form.email} onChange={update('email')} />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>
            <div className="field">
              <label htmlFor="phone">Teléfono</label>
              <input id="phone" type="tel" value={form.phone} onChange={update('phone')} />
            </div>
          </div>

          <div className="field">
            <label htmlFor="project">Proyecto de interés</label>
            <select id="project" value={form.project} onChange={update('project')}>
              <option value="">Seleccioná un proyecto</option>
              {contact.projectOptions.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="message">Mensaje</label>
            <textarea id="message" rows={4} value={form.message} onChange={update('message')} />
            {errors.message && <span className="field-error">{errors.message}</span>}
          </div>

          <button type="submit" className="btn btn-primary contact-submit">
            Enviar consulta <Send size={16} />
          </button>
        </form>
      </div>
    </Section>
  )
}
