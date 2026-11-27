import { useEffect, useRef, useState } from "react";
import logo from "../assets/LucasViniciusLogo.png";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { GoGlobe } from "react-icons/go";
import { FiChevronDown, FiMoon, FiSun } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "motion/react";
import { IoMdDownload } from "react-icons/io";
import { getCvPath } from "../utils/cv";

type NavBarProps = {
  theme: "dark" | "light";
  onToggleTheme: () => void;
};

const languages = [
  { code: "pt", label: "Português", short: "PT", flag: "🇧🇷" },
  { code: "es", label: "Español", short: "ES", flag: "🇪🇸" },
  { code: "en", label: "English", short: "EN", flag: "🇺🇸" },
];

const NavBar = ({ theme, onToggleTheme }: NavBarProps) => {
  const { i18n, t } = useTranslation();
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const activeLanguage =
    languages.find(
      (language) => language.code === i18n.resolvedLanguage?.slice(0, 2),
    ) ?? languages[0];

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowLangDropdown(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowLangDropdown(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const changeLanguage = (lang: string) => {
    void i18n.changeLanguage(lang);
    setShowLangDropdown(false);
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="site-nav mb-8 flex items-center justify-between py-6 md:mb-16"
    >
      <a
        href="#top"
        className="flex items-center gap-3"
        aria-label="Lucas Vinicius - início"
      >
        <img
          className="h-10 w-10 select-none object-contain"
          src={logo}
          alt="Lucas Vinicius"
        />
        <span className="hidden text-sm font-semibold tracking-wide sm:inline">
          LUCAS<span className="accent-text">.</span>
        </span>
      </a>

      <div className="flex items-center gap-3 sm:gap-5">
        <a
          href="https://linkedin.com/in/lucas-vinicius-bermudes"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="nav-icon"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://github.com/LucasViniciusBermudes"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="nav-icon"
        >
          <FaGithub />
        </a>

        <a
          href={getCvPath()}
          download
          aria-label={t("contacts.cv")}
          title={t("contacts.cv")}
          className="nav-icon"
        >
          <IoMdDownload />
        </a>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={
            theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"
          }
          title={theme === "dark" ? "Light mode" : "Dark mode"}
          className="nav-icon theme-toggle"
        >
          {theme === "dark" ? <FiSun /> : <FiMoon />}
        </button>

        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            aria-label={t("navigation.language")}
            aria-haspopup="menu"
            aria-expanded={showLangDropdown}
            onClick={() => setShowLangDropdown((current) => !current)}
            className={`language-trigger ${showLangDropdown ? "is-open" : ""}`}
          >
            <GoGlobe className="text-base" />
            <span>
              {activeLanguage.flag} {activeLanguage.short}
            </span>
            <FiChevronDown
              className={`transition-transform duration-200 ${showLangDropdown ? "rotate-180" : ""}`}
            />
          </button>
          <AnimatePresence>
            {showLangDropdown && (
              <motion.div
                role="menu"
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="language-menu absolute right-0 z-50 mt-3 w-48 overflow-hidden rounded-xl p-1.5 shadow-2xl"
              >
                {languages.map((language) => (
                  <button
                    key={language.code}
                    type="button"
                    role="menuitemradio"
                    aria-checked={activeLanguage.code === language.code}
                    onClick={() => changeLanguage(language.code)}
                    className={`language-option ${activeLanguage.code === language.code ? "is-active" : ""}`}
                  >
                    <span className="text-lg">{language.flag}</span>
                    <span className="flex-1 text-left">{language.label}</span>
                    <span className="text-xs opacity-60">{language.short}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.nav>
  );
};

export default NavBar;
