import { motion } from 'framer-motion'
import { ArrowUpRight, MapPin, Ruler } from 'lucide-react'
import type { Project } from '../data/content'

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
    >
      <div className="project-media">
        <img src={project.image} alt={project.name} loading="lazy" />
        <div className="project-overlay">
          <a href="#contacto" className="project-overlay-cta" aria-label={`Más sobre ${project.name}`}>
            Solicitar información <ArrowUpRight size={18} />
          </a>
        </div>
        <span className="project-price">{project.priceFrom}</span>
      </div>
      <div className="project-body">
        <h3 className="project-name">{project.name}</h3>
        <p className="project-meta">
          <MapPin size={15} /> {project.location}
        </p>
        <div className="project-foot">
          <span className="project-area">
            <Ruler size={15} /> {project.area}
          </span>
          <a href="#contacto" className="project-link" aria-label={`Más sobre ${project.name}`}>
            Ver más <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </motion.article>
  )
}
