import { motion } from 'framer-motion'
import { fadeInUp } from '@utils'

/**
 * SectionHeader
 * @param {string}  label     — small caps label above title
 * @param {string}  title     — main heading (supports JSX for line breaks)
 * @param {string}  subtitle  — optional paragraph beneath title
 * @param {string}  className — extra classes on the wrapper
 * @param {boolean} center    — center-align everything
 */
export default function SectionHeader({ label, title, subtitle, className = '', center = false }) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''} ${className}`}>
      <motion.p
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="section-label"
      >
        {label}
      </motion.p>

      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        custom={1}
        viewport={{ once: true }}
        className="section-title"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          custom={2}
          viewport={{ once: true }}
          className={`section-subtitle ${center ? 'mx-auto' : ''}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
