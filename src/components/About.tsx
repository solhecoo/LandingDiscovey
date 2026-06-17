import { CheckCircle2 } from 'lucide-react'
import Section from './ui/Section'
import { about } from '../data/content'
import './About.css'

export default function About() {
  return (
    <Section id="nosotros" className="about">
      <div className="container about-inner">
        <div className="about-media">
          <img src={about.image} alt="Equipo Discovey" loading="lazy" />
        </div>
        <div className="about-content">
          <span className="eyebrow">{about.eyebrow}</span>
          <h2 className="section-title">{about.title}</h2>
          {about.paragraphs.map((p) => (
            <p key={p} className="about-text">
              {p}
            </p>
          ))}
          <ul className="about-points">
            <li>
              <CheckCircle2 size={18} /> Documentación en regla
            </li>
            <li>
              <CheckCircle2 size={18} /> Acompañamiento legal
            </li>
            <li>
              <CheckCircle2 size={18} /> Desarrollo planificado
            </li>
          </ul>
        </div>
      </div>
    </Section>
  )
}
