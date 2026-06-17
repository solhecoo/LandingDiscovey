import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'
import { contact } from '../data/content'
import './WhatsAppFloat.css'

export default function WhatsAppFloat() {
  const [showTooltip, setShowTooltip] = useState(true)
  const phone = contact.phone.replace(/\s/g, '').replace('+', '')
  const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent('Hola, me interesa recibir información sobre los proyectos de Discovey.')}`

  return (
    <div className="wa-float">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            className="wa-tooltip"
            initial={{ opacity: 0, x: 12, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 12, scale: 0.9 }}
            transition={{ duration: 0.25 }}
          >
            <span>Hablemos por WhatsApp</span>
            <button
              type="button"
              className="wa-tooltip-close"
              onClick={() => setShowTooltip(false)}
              aria-label="Cerrar"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-btn"
        aria-label="Contactar por WhatsApp"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageCircle size={26} />
      </motion.a>
    </div>
  )
}
