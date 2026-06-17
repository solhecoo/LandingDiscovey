import Section from './ui/Section'
import ProjectCard from './ProjectCard'
import { projects } from '../data/content'
import './Projects.css'

export default function Projects() {
  return (
    <Section id="proyectos" className="projects">
      <div className="container">
        <div className="projects-head">
          <div>
            <span className="eyebrow">Proyectos</span>
            <h2 className="section-title">Desarrollos disponibles</h2>
          </div>
          <p className="section-lead">
            Lotes en condominio en ubicaciones estratégicas, con planificación y respaldo legal.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </Section>
  )
}
