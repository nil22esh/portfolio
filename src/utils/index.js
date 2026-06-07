import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// ─── cn ───────────────────────────────────────────────────────────────────────
// Merge Tailwind classes safely (resolves conflicts).
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// ─── Framer Motion Variants ───────────────────────────────────────────────────

export const fadeInUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

export const fadeIn = {
  hidden:  { opacity: 0 },
  visible: (i = 0) => ({
    opacity: 1,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
}

export const scaleIn = {
  hidden:  { opacity: 0, scale: 0.9 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, delay: i * 0.08, ease: 'backOut' },
  }),
}

export const slideInLeft = {
  hidden:  { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

export const staggerContainer = {
  hidden:  {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

// ─── Misc helpers ─────────────────────────────────────────────────────────────

/** Smooth scroll to an element by id */
export function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

/** Color map for certification card accents */
export const colorMap = {
  amber:  'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  violet: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  green:  'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  cyan:   'bg-sky-500/10 text-sky-400 border-sky-500/20',
  red:    'bg-red-500/10 text-red-400 border-red-500/20',
}
