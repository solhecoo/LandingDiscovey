import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import type { ReactNode, MouseEvent } from 'react'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  href?: string
  type?: 'button' | 'submit'
  onClick?: () => void
  strength?: number
}

export default function MagneticButton({
  children,
  className = '',
  href,
  type,
  onClick,
  strength = 0.3,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const handleMouse = (e: MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * strength
    const y = (e.clientY - rect.top - rect.height / 2) * strength
    setPos({ x, y })
  }

  const reset = () => setPos({ x: 0, y: 0 })

  const props = {
    ref: ref as React.RefObject<HTMLAnchorElement & HTMLButtonElement>,
    className,
    onMouseMove: handleMouse,
    onMouseLeave: reset,
    onClick,
    animate: pos,
    transition: { type: 'spring', stiffness: 250, damping: 15, mass: 0.5 },
  }

  if (href) {
    return (
      <motion.a href={href} {...props}>
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button type={type || 'button'} {...props}>
      {children}
    </motion.button>
  )
}
