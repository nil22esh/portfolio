import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { Send, Github, Linkedin, Twitter, Mail, MapPin } from "lucide-react";
import SectionHeader from "@ui/SectionHeader";
import { personal } from "@data/portfolioData";
import { fadeInUp, staggerContainer } from "@utils";

// ── Replace these with your real EmailJS credentials ──────────────────────────
const EMAILJS_SERVICE = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC = "YOUR_PUBLIC_KEY";
// ─────────────────────────────────────────────────────────────────────────────

const CONTACT_LINKS = [
  { icon: Mail, label: personal.email, href: personal.socials.email },
  { icon: MapPin, label: personal.location, href: "#" },
  {
    icon: Linkedin,
    label: "https://www.linkedin.com/in/nilesh-suryavanshi-623aa4238/",
    href: personal.socials.linkedin,
  },
  {
    icon: Github,
    label: "https://github.com/nil22esh",
    href: personal.socials.github,
  },
  {
    icon: Twitter,
    label: "twitter.com/",
    href: personal.socials.twitter,
  },
];

export default function Contact() {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE,
        EMAILJS_TEMPLATE,
        formRef.current,
        EMAILJS_PUBLIC,
      );
      toast.success("Message sent! I'll get back to you soon 🎉");
      formRef.current.reset();
    } catch {
      toast.error("Failed to send. Please email me directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section-pad">
      <div className="section-container">
        <SectionHeader
          label="Get In Touch"
          title={
            <>
              Let's Build Something
              <br />
              Amazing Together
            </>
          }
          subtitle="Open to full-time roles and freelance projects. My inbox is always open."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left — links */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.p
              variants={fadeInUp}
              className="text-gray-400 leading-relaxed mb-6"
            >
              I'm currently open to opportunities at product-based companies.
              Whether you have a job opening, a project idea, or just want to
              connect — reach out anytime.
            </motion.p>

            <motion.div variants={staggerContainer} className="space-y-3">
              {CONTACT_LINKS.map(({ icon: Icon, label, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  variants={fadeInUp}
                  custom={i}
                  className="flex items-center gap-3 p-3 bg-dark-surface border border-dark-border rounded-xl text-sm text-gray-400 hover:text-white hover:border-dark-border2 transition-all group"
                >
                  <Icon
                    size={16}
                    className="text-gray-500 group-hover:text-accent transition-colors"
                  />
                  {label}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — form */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <motion.div variants={fadeInUp}>
                <label className="form-label">Your Name</label>
                <input
                  name="from_name"
                  required
                  className="form-input"
                  placeholder="John Doe"
                />
              </motion.div>
              <motion.div variants={fadeInUp} custom={1}>
                <label className="form-label">Email Address</label>
                <input
                  name="reply_to"
                  type="email"
                  required
                  className="form-input"
                  placeholder="john@company.com"
                />
              </motion.div>
            </div>

            <motion.div variants={fadeInUp} custom={2}>
              <label className="form-label">Subject</label>
              <input
                name="subject"
                required
                className="form-input"
                placeholder="Job Opportunity / Project Discussion"
              />
            </motion.div>

            <motion.div variants={fadeInUp} custom={3}>
              <label className="form-label">Message</label>
              <textarea
                name="message"
                required
                rows={5}
                className="form-input resize-none"
                placeholder="Tell me about the opportunity or project..."
              />
            </motion.div>

            <motion.button
              variants={fadeInUp}
              custom={4}
              type="submit"
              disabled={sending}
              className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {sending ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />{" "}
                  Sending...
                </>
              ) : (
                <>
                  <Send size={15} /> Send Message
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
