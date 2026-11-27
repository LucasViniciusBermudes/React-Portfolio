import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowUpRight, FiMail, FiMapPin } from "react-icons/fi";
import { getCvPath } from "../utils/cv";

const Contact = () => {
  const { t, i18n } = useTranslation();
  const subject = encodeURIComponent(t("contacts.emailSubject"));
  const body = encodeURIComponent(t("contacts.emailBody"));

  return (
    <section id="contact" className="section-shell border-b-0 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
        className="surface-card relative mx-auto mt-20 max-w-4xl overflow-hidden px-6 py-12 text-center sm:px-12"
      >
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-violet-600/15 blur-3xl" />
        <p className="relative text-xs font-semibold uppercase tracking-[.22em] text-violet-400">
          {t("contacts.eyebrow")}
        </p>
        <h2 className="relative mt-4 text-3xl font-semibold text-[var(--text)] sm:text-4xl">
          {t("contacts.contact")}
        </h2>
        <p className="body-copy relative mx-auto mt-4 max-w-xl">
          {t("contacts.availability")}
        </p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:lucasviniciusbermudes@gmail.com?subject=${subject}&body=${body}`}
            className="primary-button"
          >
            <FiMail /> {t("contacts.emailCta")} <FiArrowUpRight />
          </a>
          <a href={getCvPath()} download className="secondary-button">
            {t("contacts.cv")}
          </a>
        </div>
        <div className="relative mt-8 flex flex-wrap items-center justify-center gap-5 text-sm text-[var(--muted)]">
          <span className="inline-flex items-center gap-2">
            <FiMapPin className="text-violet-400" /> {t("contacts.location")}
          </span>
          <span>{t("contacts.email")}</span>
        </div>
        <div className="relative mt-7 flex justify-center gap-5 text-2xl">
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
        </div>
      </motion.div>
      <p className="mt-8 text-center text-xs text-[var(--muted)]">
        © {new Date().getFullYear()} Lucas Vinicius ·{" "}
        {t("footer.madeWith", { lng: i18n.language })}
      </p>
    </section>
  );
};

export default Contact;
