import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import SectionHeader from "@ui/SectionHeader";
import { education } from "@data/portfolioData";
import { fadeInUp, staggerContainer } from "@utils";

export default function Education() {
  return (
    <section id="education" className="section-pad">
      <div className="section-container">
        <SectionHeader label="Academic Background" title="Education" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 gap-5"
        >
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              variants={fadeInUp}
              custom={i}
              className="card p-5 relative overflow-hidden"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent to-accent-cyan" />

              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={18} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="text-accent text-xs font-medium mt-0.5">
                    {edu.school}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-500">{edu.period}</span>
                <span className="text-xs font-semibold text-status-green">
                  {edu.score}
                </span>
              </div>

              <p className="text-xs text-gray-600 leading-relaxed">
                {edu.courses}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
