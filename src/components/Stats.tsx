import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'framer-motion'
import { stats, statsImage } from '../data/content'
import type { Stat } from '../data/content'
import './Stats.css'

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, stat.value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setValue(Math.round(latest)),
    })
    return () => controls.stop()
  }, [inView, stat.value])

  return (
    <span ref={ref} className="stat-value">
      {value}
      {stat.suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section className="stats">
      <img
        src={statsImage}
        alt=""
        className="stats-bg"
        loading="lazy"
        aria-hidden
      />
      <div className="stats-overlay" aria-hidden />
      <div className="container stats-grid">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="stat"
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.6,
              delay: i * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Counter stat={stat} />
            <span className="stat-label">{stat.label}</span>
            <motion.div
              className="stat-bar"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, delay: i * 0.12 + 0.3, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
