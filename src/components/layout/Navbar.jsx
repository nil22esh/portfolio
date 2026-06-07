import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Download } from "lucide-react";
import { useTheme } from "@/App";
import { useScrollSpy } from "@hooks";
import { scrollTo, cn } from "@utils";
import { personal } from "@data/portfolioData";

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

const NAV_LINKS = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Certs", id: "certifications" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const { isDark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobile] = useState(false);
  const active = useScrollSpy(
    NAV_LINKS.map((l) => l.id),
    120,
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id) => {
    scrollTo(id);
    setMobile(false);
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-dark-bg/85 backdrop-blur-xl border-b border-dark-border shadow-lg"
            : "bg-transparent",
        )}
      >
        <nav className="section-container h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="font-display text-xl font-extrabold gradient-text"
          >
            Nilesh.
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8 list-none">
            {NAV_LINKS.map(({ label, id }) => (
              <li key={id}>
                <button
                  onClick={() => handleNav(id)}
                  className={cn("nav-link text-sm", active === id && "active")}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggle}
              className="p-2 rounded-lg border border-dark-border text-gray-400 hover:text-white hover:border-dark-border2 transition-all"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              onClick={handleDownloadResume}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium border border-dark-border text-gray-400 hover:text-accent hover:border-accent px-3 py-2 rounded-lg transition-all"
            >
              <Download size={13} />
              Resume
            </button>

            <button
              onClick={() => handleNav("contact")}
              className="hidden sm:block btn-primary text-xs px-4 py-2"
            >
              Hire Me →
            </button>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 border border-dark-border rounded-lg text-gray-400"
              onClick={() => setMobile((o) => !o)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 bg-dark-bg/95 backdrop-blur-xl border-b border-dark-border md:hidden"
          >
            <ul className="section-container py-6 flex flex-col gap-4 list-none">
              {NAV_LINKS.map(({ label, id }) => (
                <li key={id}>
                  <button
                    onClick={() => handleNav(id)}
                    className={cn(
                      "w-full text-left text-base font-medium transition-colors",
                      active === id ? "text-accent" : "text-gray-400",
                    )}
                  >
                    {label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => handleNav("contact")}
                  className="btn-primary w-full justify-center mt-2"
                >
                  Hire Me →
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
