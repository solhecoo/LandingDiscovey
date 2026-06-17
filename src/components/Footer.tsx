import { brand, contact, navLinks, socials } from '../data/content'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#inicio" className="brand">
            <span className="brand-mark" aria-hidden>
              <svg viewBox="0 0 32 32" width="26" height="26" fill="none">
                <rect width="32" height="32" rx="7" fill="currentColor" />
                <path
                  d="M9 21V11l7 5 7-5v10"
                  stroke="var(--color-surface)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="brand-name">{brand.name}</span>
          </a>
          <p className="footer-desc">{brand.tagline}.</p>
          <div className="footer-socials">
            {socials.map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} aria-label={label} className="social-link">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <nav className="footer-col" aria-label="Navegación del pie">
          <h4>Navegación</h4>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-col">
          <h4>Contacto</h4>
          <span>{contact.address}</span>
          <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span>{contact.hours}</span>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {brand.name}. Todos los derechos reservados.
        </span>
        <span className="footer-note">Sitio demostrativo · contenido placeholder</span>
      </div>
    </footer>
  )
}
