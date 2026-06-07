import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  Download,
  ArrowRight,
} from "lucide-react";
import { personal } from "@data/portfolioData";
import { scrollTo, fadeInUp, staggerContainer } from "@utils";

const handleDownloadResume = async () => {
  try {
    const response = await fetch("/U_Resume.pdf");
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Nilesh_Suryavanshi_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Failed to download resume:", error);
    // Fallback to Google Drive link
    window.open(personal.resumeUrl, "_blank");
  }
};

const ROLES = [
  "Full Stack Developer",
  2000,
  "MERN Stack Engineer",
  2000,
  "PERN Stack Engineer",
  2000,
  "Cloud Solutions Builder",
  2000,
];

const SOCIALS = [
  { icon: Github, href: personal.socials.github, label: "GitHub" },
  { icon: Linkedin, href: personal.socials.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: personal.socials.twitter, label: "Twitter" },
  { icon: Mail, href: personal.socials.email, label: "Email" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
    >
      {/* Background grid + gradient orbs */}
      <div className="absolute inset-0 bg-grid opacity-100" aria-hidden />
      <div
        className="absolute top-1/4 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
        aria-hidden
      />
      <div
        className="absolute bottom-1/4 -right-40 w-96 h-96 bg-accent-cyan/10 rounded-full blur-3xl"
        aria-hidden
      />

      <div className="section-container relative z-10 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — copy */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Available badge */}
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 mb-6"
            >
              <span className="flex items-center gap-2 bg-dark-surface border border-dark-border2 px-4 py-1.5 rounded-full text-sm text-gray-400">
                <span className="w-2 h-2 rounded-full bg-status-green animate-pulse-slow" />
                Actively looking for opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={fadeInUp}
              custom={1}
              className="font-display text-5xl sm:text-6xl font-extrabold leading-[1.08] mb-4"
            >
              Hi, I'm <span className="gradient-text">{personal.name}</span>
            </motion.h1>

            {/* Animated role */}
            <motion.div
              variants={fadeInUp}
              custom={2}
              className="font-display text-xl sm:text-2xl font-semibold text-gray-400 mb-6 h-8"
            >
              <TypeAnimation
                sequence={ROLES}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </motion.div>

            {/* Bio */}
            <motion.p
              variants={fadeInUp}
              custom={3}
              className="text-gray-400 text-lg leading-relaxed max-w-xl mb-8"
            >
              Specializing in{" "}
              <span className="text-white font-medium">MERN &amp; PERN</span>{" "}
              stack — building scalable web apps, RESTful APIs, and cloud-based
              solutions that ship fast and scale further.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              custom={4}
              className="flex flex-wrap gap-3 mb-8"
            >
              <button onClick={handleDownloadResume} className="btn-primary">
                <Download size={16} /> Download Resume
              </button>
              <button
                onClick={() => scrollTo("projects")}
                className="btn-secondary"
              >
                View Projects <ArrowRight size={15} />
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div variants={fadeInUp} custom={5} className="flex gap-3">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center border border-dark-border rounded-xl text-gray-500 hover:text-accent hover:border-accent hover:bg-accent/5 transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — profile card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex justify-center"
          >
            <ProfileCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProfileCard() {
  return (
    <div className="relative w-full max-w-sm">
      {/* Glow border */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-accent via-accent-cyan to-transparent opacity-30 blur-sm" />
      <div className="relative bg-dark-surface border border-dark-border rounded-2xl p-6">
        {/* Avatar */}
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-accent-cyan flex items-center justify-center font-display text-2xl font-extrabold text-white mb-4">
          {personal.initials}
        </div>

        <p className="font-display font-bold text-lg mb-0.5">{personal.name}</p>
        <p className="text-accent text-sm font-medium mb-4">
          {personal.role} · {personal.tagline}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2.5 mb-4">
          {personal.stats.map(({ value, label }) => (
            <div
              key={label}
              className="bg-dark-bg3 rounded-xl px-3 py-3 text-center"
            >
              <span className="block font-display text-2xl font-extrabold text-accent leading-none mb-1">
                {value}
              </span>
              <span className="text-xs text-gray-500 uppercase tracking-wider">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Tech stack chips */}
        <div className="flex flex-wrap gap-1.5">
          {[
            "React",
            "Node.js",
            "PostgreSQL",
            "TypeScript",
            "MongoDB",
            "AWS",
            "Docker",
            "Redis",
            "Express",
          ].map((t) => (
            <span
              key={t}
              className="bg-dark-bg4 border border-dark-border text-gray-400 px-2.5 py-1 rounded-md text-xs font-medium"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
