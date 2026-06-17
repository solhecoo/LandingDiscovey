/* ============================================================
   Discovey — CONTENIDO DE LA LANDING
   Esta es la ÚNICA fuente de textos y datos del sitio.
   TODO: reemplazá los placeholders por tu contenido real
   (proyectos, precios, textos, contacto, redes).
   ============================================================ */

import type { LucideIcon } from 'lucide-react'
import {
  Building2,
  ScrollText,
  TrendingUp,
  ShieldCheck,
  Facebook,
  Instagram,
  MessageCircle,
  Music2,
} from 'lucide-react'

export const brand = {
  name: 'Discovey',
  // TODO: reemplazar por tu tagline real
  tagline: 'Inversión inmobiliaria con planificación y respaldo legal',
}

export interface NavLink {
  label: string
  href: string
}

export const navLinks: NavLink[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Por qué invertir', href: '#beneficios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'FAQ', href: '#faq' },
]

export const hero = {
  eyebrow: 'Lotes en condominio',
  titleStatic: 'Lotes en condominio con',
  rotatingWords: ['planificación', 'respaldo legal', 'valorización', 'seguridad'],
  // TODO: ajustar subtítulo
  subtitle:
    'Invertí en proyectos planificados, con orden urbano y valorización fundamentada. Seguridad jurídica de principio a fin.',
  primaryCta: { label: 'Ver proyectos', href: '#proyectos' },
  secondaryCta: { label: 'Hablar con un asesor', href: '#contacto' },
  images: [
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=75',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=75',
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=600&q=75',
  ],
}

export interface Project {
  id: string
  name: string
  location: string
  priceFrom: string
  area: string
  // TODO: reemplazar por la URL de tu imagen real (o /public/...)
  image: string
}

export const projects: Project[] = [
  {
    id: 'baru',
    name: 'Barú Beach', // TODO: reemplazar
    location: 'Cartagena, Colombia',
    priceFrom: 'Desde $124.7M',
    area: '200+ m²',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'covenas',
    name: 'Coveñas Beach Club', // TODO: reemplazar
    location: 'Coveñas, Colombia',
    priceFrom: 'Desde $134M',
    area: '200+ m²',
    image:
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=70',
  },
  {
    id: 'mallorca',
    name: 'Palma de Mallorca', // TODO: reemplazar
    location: 'Cartagena, Colombia',
    priceFrom: 'Desde $244.2M',
    area: '207+ m²',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=70',
  },
]

export const benefitsImage =
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=75'

export interface Benefit {
  icon: LucideIcon
  title: string
  description: string
}

export const benefits: Benefit[] = [
  {
    icon: Building2,
    title: 'Planeación y orden urbano',
    description:
      'Proyectos diseñados con criterios urbanísticos claros que protegen tu inversión y el entorno.',
  },
  {
    icon: ScrollText,
    title: 'Construcción con lineamientos claros',
    description:
      'Normas constructivas definidas que garantizan armonía, calidad y plusvalía en el tiempo.',
  },
  {
    icon: TrendingUp,
    title: 'Valorización con fundamento real',
    description:
      'Ubicaciones estratégicas y desarrollo planificado que sustentan la apreciación del activo.',
  },
  {
    icon: ShieldCheck,
    title: 'Respaldo y seguridad legal',
    description:
      'Cada lote con su documentación en regla y acompañamiento jurídico durante todo el proceso.',
  },
]

export interface Stat {
  // TODO: reemplazar por tus números reales
  value: number
  suffix: string
  label: string
}

export const stats: Stat[] = [
  { value: 12, suffix: '+', label: 'Años de experiencia' },
  { value: 540, suffix: '+', label: 'Familias satisfechas' },
  { value: 18, suffix: '%', label: 'Valorización anual promedio' },
  { value: 100, suffix: '%', label: 'Garantía legal' },
]

export const statsImage =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=70'

export const about = {
  eyebrow: 'Nosotros',
  title: 'Legalidad, planificación y desarrollo en cada proyecto',
  // TODO: reemplazar por tu historia/misión real
  paragraphs: [
    'En Discovey acompañamos a las familias en su inversión inmobiliaria con un modelo basado en la transparencia y el respaldo jurídico.',
    'Desarrollamos lotes en condominio bajo lineamientos urbanos claros, priorizando la valorización fundamentada y la tranquilidad de quienes confían en nosotros.',
  ],
  image:
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=70',
}

export interface Faq {
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    question: '¿Qué diferencia a un lote en condominio?',
    answer:
      'Está dentro de un proyecto planificado con áreas comunes, normas de construcción y seguridad jurídica, a diferencia de un lote suelto sin planeación.',
  },
  {
    question: '¿Los proyectos cumplen con la legalidad?',
    answer:
      'Sí. Cada proyecto cuenta con la documentación en regla y acompañamiento legal durante todo el proceso de compra.',
  },
  {
    question: '¿Cuánto se valoriza la inversión?',
    answer:
      'La valorización depende de la ubicación y el avance del proyecto; trabajamos con fundamentos reales de desarrollo urbano. (TODO: ajustar cifras)',
  },
  {
    question: '¿Tengo libertad para construir?',
    answer:
      'Sí, respetando los lineamientos del condominio que protegen la armonía y la plusvalía del conjunto.',
  },
  {
    question: '¿Ofrecen financiación?',
    answer:
      'Contamos con planes de pago flexibles. Un asesor puede detallarte las opciones según el proyecto. (TODO: confirmar condiciones)',
  },
  {
    question: '¿Cuáles son los tiempos de entrega?',
    answer:
      'Varían según la etapa del proyecto. Te informamos los plazos estimados de cada desarrollo al momento de la asesoría.',
  },
]

export const contact = {
  eyebrow: 'Contacto',
  title: 'Hablemos de tu próxima inversión',
  // TODO: reemplazar por tus datos reales
  address: 'Cartagena, Colombia',
  phone: '+57 300 207 49 99',
  email: 'hola@discovey.com',
  hours: 'Lun a Vie 9:00–19:00 · Sáb 9:00–17:00',
  projectOptions: projects.map((p) => p.name),
  image:
    'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=75',
}

export interface SocialLink {
  icon: LucideIcon
  label: string
  href: string
}

export const socials: SocialLink[] = [
  // TODO: reemplazar por tus URLs reales
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: MessageCircle, label: 'WhatsApp', href: '#' },
  { icon: Music2, label: 'TikTok', href: '#' },
]
