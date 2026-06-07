import { motion } from "framer-motion";
import { Zap, Layers, Cloud, Users } from "lucide-react";
import SectionHeader from "@ui/SectionHeader";
import { personal } from "@data/portfolioData";
import { fadeInUp, staggerContainer } from "@utils";

const HIGHLIGHTS = [
  {
    icon: Zap,
    title: "Performance First",
    desc: "Optimized APIs handling 50k+ daily requests with sub-200ms response times via Redis and query tuning.",
    color: "text-yellow-400 bg-yellow-400/10",
  },
  {
    icon: Layers,
    title: "Scalable Architecture",
    desc: "Designed microservices and monorepos used by teams of 10+ developers in production.",
    color: "text-violet-400 bg-violet-400/10",
  },
  {
    icon: Cloud,
    title: "Cloud Native",
    desc: "Deployed and managed apps on AWS (EC2, S3, Lambda, RDS) with infrastructure as code.",
    color: "text-sky-400 bg-sky-400/10",
  },
  {
    icon: Users,
    title: "Team Player",
    desc: "Code reviews, documentation, and mentoring junior devs in fast-paced Agile environments.",
    color: "text-emerald-400 bg-emerald-400/10",
  },
];

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="section-container">
        <SectionHeader
          label="About Me"
          title={
            <>
              Crafting Digital Experiences
              <br />
              That Matter
            </>
          }
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio text */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {personal.bio.map((para, i) => (
              <motion.p
                key={i}
                variants={fadeInUp}
                custom={i}
                className="text-gray-400 leading-relaxed"
              >
                {para}
              </motion.p>
            ))}

            <motion.div variants={fadeInUp} custom={3} className="pt-2">
              <div className="flex flex-wrap gap-2">
                {["Open to Work", "Pune, India", "Full-time / Contract"].map(
                  (tag) => (
                    <span key={tag} className="accent-tag">
                      {tag}
                    </span>
                  ),
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Highlight cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-3"
          >
            {HIGHLIGHTS.map(({ icon: Icon, title, desc, color }, i) => (
              <motion.div
                key={title}
                variants={fadeInUp}
                custom={i}
                className="card card-hover p-4 flex gap-4 items-start cursor-default"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}
                >
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm mb-1">
                    {title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
