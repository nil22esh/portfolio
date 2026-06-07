import { motion } from "framer-motion";
import SectionHeader from "@ui/SectionHeader";
import { experience } from "@data/portfolioData";
import { fadeInUp, staggerContainer } from "@utils";

export default function Experience() {
  return (
    <section id="experience" className="section-pad bg-dark-bg2">
      <div className="section-container">
        <SectionHeader
          label="Career Journey"
          title="Work Experience"
          subtitle="Building production-grade software across diverse domains."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative pl-6"
        >
          {/* Vertical line */}
          <div className="absolute left-0 top-2 bottom-8 w-px bg-dark-border" />

          {experience.map((job, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              custom={i}
              className="relative mb-8 last:mb-0"
            >
              {/* Dot */}
              <div className="absolute -left-[22px] top-5 w-3 h-3 rounded-full bg-accent border-2 border-dark-bg2 ring-4 ring-accent/20" />

              <div className="card card-hover p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                  <div>
                    <h3 className="font-display font-bold text-base">
                      {job.role}
                    </h3>
                    <p className="text-accent text-sm font-medium">
                      {job.company}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-xs text-gray-500 bg-dark-bg3 border border-dark-border px-2.5 py-1 rounded-lg">
                      {job.period}
                    </span>
                    <span className="text-xs text-gray-600">{job.type}</span>
                  </div>
                </div>

                {job.description.map((line, idx) => (
                  <p
                    key={idx}
                    className="text-gray-400 text-sm leading-relaxed mb-2"
                  >
                    ⚫ {line}
                  </p>
                ))}
                {/* <p className="text-gray-400 text-sm leading-relaxed mb-3">{job.description}</p> */}

                <div className="flex flex-wrap gap-1.5">
                  {job.tags.map((tag) => (
                    <span key={tag} className="accent-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
