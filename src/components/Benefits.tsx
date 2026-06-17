import { motion } from 'framer-motion'
import Section from './ui/Section'
import AnimatedIcon from './ui/AnimatedIcon'
import { benefits, benefitsImage } from '../data/content'
import './Benefits.css'

export default function Benefits() {
  return (
    <Section id="beneficios" className="benefits">
      <div className="container benefits-layout">
        <div className="benefits-main">
          <div className="benefits-head">
            <span className="eyebrow">Por qué invertir</span>
            <h2 className="section-title">Una inversión con fundamentos</h2>
            <p className="section-lead">
              Cada proyecto se sostiene sobre planificación, normativa clara y seguridad jurídica.
            </p>
          </div>

          <div className="benefits-grid">
            {benefits.map((benefit, i) => (
              <motion.article
                key={benefit.title}
                className="benefit-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <AnimatedIcon icon={benefit.icon} size={26} boxed />
                <h3 className="benefit-title">{benefit.title}</h3>
                <p className="benefit-text">{benefit.description}</p>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.div
          className="benefits-media"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={benefitsImage} alt="Casa moderna en condominio" loading="lazy" />
        </motion.div>
      </div>
    </Section>
  )
}
