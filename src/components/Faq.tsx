import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import Section from './ui/Section'
import { faqs } from '../data/content'
import './Faq.css'

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <Section id="faq" className="faq">
      <div className="container faq-inner">
        <div className="faq-head">
          <span className="eyebrow">FAQ</span>
          <h2 className="section-title">Preguntas frecuentes</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, i) => {
            const isOpen = open === i
            return (
              <div key={faq.question} className={['faq-item', isOpen ? 'is-open' : ''].join(' ')}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span>{faq.question}</span>
                  <Plus className="faq-icon" size={20} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-answer-wrap"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="faq-answer">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
