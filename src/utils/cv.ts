import i18n from "../i18n";

export const getCvPath = () => {
  return i18n.resolvedLanguage?.startsWith("pt")
    ? "/assets/cv/Lucas-Vinicius-CV-PT.pdf"
    : "/assets/cv/Lucas-Vinicius-CV-EN.pdf";
};
