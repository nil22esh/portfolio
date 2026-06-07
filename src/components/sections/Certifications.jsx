import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import SectionHeader from '@ui/SectionHeader'
import { certifications } from '@data/portfolioData'
import { fadeInUp, staggerContainer, colorMap, cn } from '@utils'

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad bg-dark-bg2">
      <div className="section-container">
        <SectionHeader
          label="Credentials"
          title="Certifications & Achievements"
          subtitle="Industry-recognised certifications and competition wins."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {certifications.map((cert, i) => (
            <motion.a
              key={cert.title}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeInUp}
              custom={i}
              whileHover={{ y: -3, transition: { duration: 0.18 } }}
              className="card p-4 flex gap-3 items-start group"
            >
              <div className={cn(
                'w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 border',
                colorMap[cert.color] ?? colorMap.violet,
              )}>
                {cert.icon}
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-sm leading-snug mb-0.5 group-hover:text-accent transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs text-gray-500">{cert.issuer}</p>
                <p className="text-xs text-accent font-medium mt-1">{cert.year} · {cert.id}</p>
              </div>

              <ExternalLink size={13} className="text-gray-600 flex-shrink-0 group-hover:text-accent transition-colors mt-0.5" />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
