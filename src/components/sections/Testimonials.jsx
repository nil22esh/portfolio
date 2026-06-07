import { motion } from 'framer-motion'
import SectionHeader from '@ui/SectionHeader'
import { testimonials } from '@data/portfolioData'
import { fadeInUp, staggerContainer } from '@utils'

export default function Testimonials() {
  return (
    <section className="section-pad bg-dark-bg2">
      <div className="section-container">
        <SectionHeader
          label="Social Proof"
          title="What People Say"
          subtitle="Feedback from engineers and leaders I've worked with."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-3 gap-5"
        >
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.name}
              variants={fadeInUp}
              custom={i}
              className="card p-5 flex flex-col"
            >
              <span className="font-display text-4xl text-accent leading-none mb-3 select-none">"</span>
              <p className="text-gray-400 text-sm leading-relaxed italic flex-1 mb-4">{t.quote}</p>
              <footer className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent to-accent-cyan flex items-center justify-center font-display text-xs font-bold text-white flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="font-display font-bold text-sm">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
