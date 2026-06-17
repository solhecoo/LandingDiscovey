import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'
import { hero } from '../data/content'
import MagneticButton from './ui/MagneticButton'
import './Hero.css'

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

function RotatingWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 3000)
    return () => clearInterval(id)
  }, [words.length])

  return (
    <span className="rotating-word-wrapper">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          className="rotating-word"
          initial={{ y: 30, opacity: 0, rotateX: -40 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          exit={{ y: -30, opacity: 0, rotateX: 40 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const blobY1 = useTransform(scrollYProgress, [0, 1], [0, -120])
  const blobY2 = useTransform(scrollYProgress, [0, 1], [0, -80])
  const blobY3 = useTransform(scrollYProgress, [0, 1], [0, -60])
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 60])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 30])
  const miniCardY = useTransform(scrollYProgress, [0, 1], [0, -40])


  return (
    <section id="inicio" className="hero" ref={sectionRef}>
      {/* Liquid blobs with parallax */}
      <div className="hero-blobs" aria-hidden>
        <motion.div
          className="hero-blob hero-blob-1"
          style={{ y: blobY1 }}
          animate={{
            borderRadius: [
              '30% 70% 70% 30% / 30% 30% 70% 70%',
              '50% 50% 30% 70% / 60% 40% 60% 40%',
              '70% 30% 50% 50% / 40% 60% 40% 60%',
              '30% 70% 70% 30% / 30% 30% 70% 70%',
            ],
            scale: [1, 1.05, 0.97, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="hero-blob hero-blob-2"
          style={{ y: blobY2 }}
          animate={{
            borderRadius: [
              '60% 40% 30% 70% / 60% 30% 70% 40%',
              '40% 60% 60% 40% / 50% 40% 60% 50%',
              '50% 50% 40% 60% / 30% 70% 30% 70%',
              '60% 40% 30% 70% / 60% 30% 70% 40%',
            ],
            scale: [1, 0.95, 1.06, 1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        <motion.div
          className="hero-blob hero-blob-3"
          style={{ y: blobY3 }}
          animate={{
            borderRadius: [
              '40% 60% 60% 40% / 50% 40% 60% 50%',
              '60% 40% 30% 70% / 60% 30% 70% 40%',
              '30% 70% 70% 30% / 30% 30% 70% 70%',
              '40% 60% 60% 40% / 50% 40% 60% 50%',
            ],
            scale: [1, 1.08, 0.96, 1],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        />
      </div>

      {/* Static buildings — left & right sides only */}
      <div className="hero-buildings" aria-hidden>
        {/* Left side */}
        <svg className="hero-buildings-layer hero-buildings-left" viewBox="0 0 320 400" preserveAspectRatio="xMinYMax slice" fill="none">
          <rect x="0" y="140" width="60" height="260" rx="3" />
          <rect x="70" y="80" width="50" height="320" rx="3" />
          <rect x="130" y="160" width="70" height="240" rx="4" />
          <rect x="210" y="100" width="45" height="300" rx="3" />
          <rect x="265" y="180" width="55" height="220" rx="3" />
          {/* Windows */}
          <rect x="15" y="160" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="30" y="160" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="15" y="178" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="30" y="178" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="85" y="100" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="100" y="100" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="85" y="118" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="100" y="118" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="145" y="180" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="160" y="180" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="175" y="180" width="6" height="6" rx="1" opacity="0.4" />
          {/* Antennas */}
          <rect x="93" y="52" width="3" height="28" rx="1.5" />
          <rect x="230" y="72" width="3" height="28" rx="1.5" />
        </svg>

        {/* Right side */}
        <svg className="hero-buildings-layer hero-buildings-right" viewBox="0 0 320 400" preserveAspectRatio="xMaxYMax slice" fill="none">
          <rect x="0" y="120" width="55" height="280" rx="3" />
          <rect x="65" y="70" width="65" height="330" rx="4" />
          <rect x="140" y="150" width="50" height="250" rx="3" />
          <rect x="200" y="90" width="60" height="310" rx="3" />
          <rect x="270" y="130" width="50" height="270" rx="3" />
          {/* Windows */}
          <rect x="15" y="140" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="30" y="140" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="15" y="158" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="30" y="158" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="80" y="90" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="95" y="90" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="110" y="90" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="80" y="108" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="95" y="108" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="110" y="108" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="215" y="110" width="6" height="6" rx="1" opacity="0.4" />
          <rect x="230" y="110" width="6" height="6" rx="1" opacity="0.4" />
          {/* Antennas */}
          <rect x="95" y="42" width="3" height="28" rx="1.5" />
          <rect x="225" y="62" width="3" height="28" rx="1.5" />
        </svg>
      </div>

      <div className="container hero-split">
        <motion.div className="hero-content" style={{ y: textY }}>
          <motion.span
            className="eyebrow hero-eyebrow"
            custom={0}
            variants={fade}
            initial="hidden"
            animate="show"
          >
            <MapPin size={14} /> {hero.eyebrow}
          </motion.span>

          <motion.h1
            className="hero-title"
            custom={1}
            variants={fade}
            initial="hidden"
            animate="show"
          >
            {hero.titleStatic}{' '}
            <RotatingWord words={hero.rotatingWords} />
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            custom={2}
            variants={fade}
            initial="hidden"
            animate="show"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            className="hero-actions"
            custom={3}
            variants={fade}
            initial="hidden"
            animate="show"
          >
            <MagneticButton href={hero.primaryCta.href} className="btn btn-primary">
              {hero.primaryCta.label} <ArrowRight size={17} />
            </MagneticButton>
            <MagneticButton href={hero.secondaryCta.href} className="btn btn-ghost">
              {hero.secondaryCta.label}
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-media"
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div className="hero-img-wrapper" style={{ y: imgY }}>
            <img
              src={hero.images[0]}
              alt="Proyecto inmobiliario de lujo"
            />
          </motion.div>
          <motion.div
            className="hero-mini-card"
            style={{ y: miniCardY }}
          >
            <span className="hero-mini-card-value">540+</span>
            <span className="hero-mini-card-label">Familias confían en nosotros</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
