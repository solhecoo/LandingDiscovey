import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'

interface AnimatedIconProps {
  icon: LucideIcon
  size?: number
  strokeWidth?: number
  /** color del recuadro contenedor */
  boxed?: boolean
  className?: string
  'aria-hidden'?: boolean
}

/**
 * Envuelve cualquier icono de lucide y aplica la microanimación estándar:
 * - reveal al entrar en viewport (scale + rotación sutil)
 * - rebote/giro al hover
 * El SVG usa currentColor, por lo que se adapta solo al tema claro/oscuro.
 */
export default function AnimatedIcon({
  icon: Icon,
  size = 24,
  strokeWidth = 1.75,
  boxed = false,
  className,
}: AnimatedIconProps) {
  const content = (
    <motion.span
      style={{ display: 'inline-flex', color: 'var(--color-accent)' }}
      initial={{ scale: 0.6, rotate: -8, opacity: 0 }}
      whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      whileHover={{ scale: 1.12, rotate: 4 }}
      transition={{ type: 'spring', stiffness: 320, damping: 16 }}
    >
      <Icon size={size} strokeWidth={strokeWidth} aria-hidden />
    </motion.span>
  )

  if (!boxed) return <span className={className}>{content}</span>

  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        padding: '0.85rem',
        borderRadius: 'var(--radius-md)',
        background: 'var(--color-accent-soft)',
      }}
    >
      {content}
    </span>
  )
}
