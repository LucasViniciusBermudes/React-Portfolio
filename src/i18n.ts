import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import es from "./locales/es.json";
import pt from "./locales/pt.json";

const STORAGE_KEY = "portfolio-lang";
const SUPPORTED = ["pt", "es", "en"];

const getInitialLanguage = (): string => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED.includes(saved)) return saved;
  } catch {
    // localStorage pode estar indisponível.
  }
  const browser = navigator.language?.slice(0, 2).toLowerCase();
  return SUPPORTED.includes(browser) ? browser : "pt";
};

const updateDocumentLanguage = (language: string) => {
  const normalized = language.slice(0, 2).toLowerCase();
  document.documentElement.lang = normalized === "pt" ? "pt-BR" : normalized;
};

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    es: { translation: es },
    pt: { translation: pt },
  },
  lng: getInitialLanguage(),
  fallbackLng: "pt",
  supportedLngs: SUPPORTED,
  interpolation: { escapeValue: false },
});

i18n.on("languageChanged", (language) => {
  updateDocumentLanguage(language);
  try {
    localStorage.setItem(STORAGE_KEY, language.slice(0, 2));
  } catch {
    // A troca de idioma continua funcionando sem persistência.
  }
});

updateDocumentLanguage(i18n.language);

export default i18n;
