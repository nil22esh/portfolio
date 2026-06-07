import { motion } from "framer-motion";
import { useState } from "react";
import { useInView } from "@hooks";
import SectionHeader from "@ui/SectionHeader";
import { skills } from "@data/portfolioData";
import { fadeInUp, staggerContainer } from "@utils";

function SkillBar({ name, level, animate }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-gray-400 min-w-[140px]">{name}</span>
      <div className="flex-1 h-1.5 bg-dark-bg4 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-accent to-accent-cyan"
          initial={{ width: 0 }}
          animate={{ width: animate ? `${level}%` : 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <span className="text-xs text-gray-600 w-8 text-right">{level}%</span>
    </div>
  );
}

function SkillsCarousel({ category }) {
  const allSkills = skills.flatMap((cat) =>
    cat.items.map((item) => ({ ...item, categoryName: cat.category })),
  );

  let filteredSkills = allSkills;

  if (category === "frontend") {
    filteredSkills = skills[0].items.map((item) => ({
      ...item,
      categoryName: "Frontend",
    }));
  } else if (category === "backend") {
    filteredSkills = skills[1].items.map((item) => ({
      ...item,
      categoryName: "Backend",
    }));
  }

  // Duplicate skills for infinite scroll effect
  const carouselSkills = [
    ...filteredSkills,
    ...filteredSkills,
    ...filteredSkills,
  ];

  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-r from-dark-bg2/50 via-dark-bg3 to-dark-bg2/50 rounded-lg border border-accent/10 py-6">
      <motion.div
        className="flex gap-4 px-4"
        animate={{ x: ["0%", "-33.333%"] }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {carouselSkills.map((skill, i) => (
          <motion.div
            key={`${skill.name}-${i}`}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-dark-bg3/40 backdrop-blur-sm whitespace-nowrap flex-shrink-0 hover:border-accent/60 transition-colors"
            whileHover={{ scale: 1.05, borderColor: "var(--accent)" }}
          >
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-accent to-accent-cyan" />
            <span className="text-sm font-medium text-gray-300">
              {skill.name}
            </span>
          </motion.div>
        ))}
      </motion.div>

      {/* Fade edges */}
      <div className="absolute top-0 left-0 w-12 h-full bg-gradient-to-r from-dark-bg2 to-transparent pointer-events-none" />
      <div className="absolute top-0 right-0 w-12 h-full bg-gradient-to-l from-dark-bg2 to-transparent pointer-events-none" />
    </div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.15 });
  const [carouselFilter, setCarouselFilter] = useState("all");

  return (
    <section id="skills" className="section-pad bg-dark-bg2">
      <div className="section-container" ref={ref}>
        <SectionHeader
          label="Technical Skills"
          title="Skills & Technologies"
          subtitle="A comprehensive toolkit built through real projects and continuous learning."
        />

        {/* Skills Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-200">Tech Stack</h3>
            <div className="flex gap-3">
              {[
                { label: "All", value: "all" },
                { label: "Frontend", value: "frontend" },
                { label: "Backend", value: "backend" },
              ].map((btn) => (
                <button
                  key={btn.value}
                  onClick={() => setCarouselFilter(btn.value)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    carouselFilter === btn.value
                      ? "bg-accent text-dark-bg1"
                      : "bg-dark-bg3 text-gray-400 hover:text-gray-200 border border-accent/20"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
          <SkillsCarousel category={carouselFilter} />
        </motion.div>

        {/* Detailed Skills */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 gap-6"
        >
          {skills.map((cat, i) => (
            <motion.div
              key={cat.category}
              variants={fadeInUp}
              custom={i}
              className="card p-6"
            >
              <div className="flex items-center gap-2.5 mb-5">
                <span className="text-xl">{cat.emoji}</span>
                <h3 className="font-display font-bold">{cat.category}</h3>
              </div>

              <div className="space-y-3">
                {cat.items.map((item) => (
                  <SkillBar
                    key={item.name}
                    name={item.name}
                    level={item.level}
                    animate={inView}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
