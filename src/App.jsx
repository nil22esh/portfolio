import { createContext, useContext, useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import Navbar from "@layout/Navbar";
import Footer from "@layout/Footer";
import Hero from "@sections/Hero";
import About from "@sections/About";
import Skills from "@sections/Skills";
import Experience from "@sections/Experience";
import Projects from "@sections/Projects";
import Expertise from "@sections/Expertise";
import Certifications from "@sections/Certifications";
import Education from "@sections/Education";
import Testimonials from "@sections/Testimonials";
import Contact from "@sections/Contact";

// ── Theme Context ──────────────────────────────────────────────────
export const ThemeContext = createContext();
export const useTheme = () => useContext(ThemeContext);

function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem("theme");
    return stored ? stored === "dark" : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <ThemeContext.Provider
      value={{ isDark, setIsDark, toggle: () => setIsDark((p) => !p) }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

// ── Home Page ──────────────────────────────────────────────────────
function Home() {
  return (
    <>
      <Helmet>
        <title>
          Nilesh Suryavanshi — Full Stack Developer | MERN/PERN Stack
        </title>
        <meta
          name="description"
          content="Full Stack Developer with 2+ years experience in MERN/PERN stack. Building scalable web apps, RESTful APIs, and cloud-based solutions."
        />
      </Helmet>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Expertise />
        <Experience />
        <Projects />
        <Certifications />
        <Education />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

// ── App ────────────────────────────────────────────────────────────
export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Add more pages here if needed */}
        </Routes>
      </Router>
    </ThemeProvider>
  );
}
