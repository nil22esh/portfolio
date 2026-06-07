import { motion } from 'framer-motion'
import SectionHeader from '@ui/SectionHeader'
import { expertise } from '@data/portfolioData'
import { fadeInUp, staggerContainer } from '@utils'

export default function Expertise() {
  return (
    <section className="section-pad">
      <div className="section-container">
        <SectionHeader
          label="Technical Expertise"
          title="Domain Expertise"
          subtitle="End-to-end ownership across the full technology stack."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {expertise.map((domain, i) => (
            <motion.div
              key={domain.title}
              variants={fadeInUp}
              custom={i}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="card p-4 text-center cursor-default"
            >
              <span className="text-3xl block mb-3">{domain.emoji}</span>
              <h3 className="font-display font-bold text-sm mb-3">{domain.title}</h3>
              <div className="flex flex-wrap gap-1 justify-center">
                {domain.items.map(item => (
                  <span key={item} className="text-gray-500 bg-dark-bg3 px-1.5 py-0.5 rounded text-[11px]">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
