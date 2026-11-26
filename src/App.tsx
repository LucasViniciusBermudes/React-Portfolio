import { useEffect, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { useTranslation } from "react-i18next";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import Projects from "./components/Projects";
import Technologies from "./components/Technologies";
import { MouseGlow } from "./components/MouseGlow";
import { BackToTop } from "./components/BackToTop";

type Theme = "dark" | "light";

const App = () => {
  const { i18n } = useTranslation();
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return localStorage.getItem("portfolio-theme") === "light"
        ? "light"
        : "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // A preferência continua funcionando mesmo sem localStorage.
    }
  }, [theme]);
  useEffect(() => {
    window.history.scrollRestoration = "manual";

    // Remove o fragmento da URL
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search,
    );

    // Volta para o topo
    window.scrollTo(0, 0);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main
        className={`portfolio-shell theme-${theme} min-h-screen overflow-x-hidden antialiased`}
      >
        <BackToTop />
        <MouseGlow />
        <div className="ambient-background" aria-hidden="true">
          <motion.span
            className="ambient-orb ambient-orb-one"
            animate={{
              x: [0, 28, -12, 0],
              y: [0, -24, 12, 0],
              scale: [1, 1.08, 0.96, 1],
            }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.span
            className="ambient-orb ambient-orb-two"
            animate={{ x: [0, -24, 16, 0], y: [0, 18, -20, 0] }}
            transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="ambient-grid" />
        </div>
        <motion.div
          key={i18n.resolvedLanguage}
          initial={{ opacity: 0.82 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.28 }}
          className="portfolio-container relative z-10 mx-auto max-w-6xl px-6 md:px-8"
        >
          <NavBar
            theme={theme}
            onToggleTheme={() =>
              setTheme((current) => (current === "dark" ? "light" : "dark"))
            }
          />
          <Hero />
          <About />
          <Technologies />
          <Experience />
          <Projects />
          <Contact />
        </motion.div>
      </main>
    </MotionConfig>
  );
};

export default App;
