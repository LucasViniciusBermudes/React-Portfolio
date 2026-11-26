import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { FiBriefcase } from "react-icons/fi";

type ExperienceItem = {
  year: string;
  role: string;
  company: string;
  description: string;
  technologies: string[];
};

const Experience = () => {
  const { t } = useTranslation();
  const experiences = t("experiences.experience", { returnObjects: true }) as ExperienceItem[];

  return (
    <section id="experience" className="section-shell">
      <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6 }} className="section-heading">{t("experiences.title")}</motion.h2>
      <div className="relative mx-auto max-w-4xl space-y-4 before:absolute before:bottom-8 before:left-[19px] before:top-8 before:w-px before:bg-violet-400/25 md:before:left-[23px]">
        {experiences.map((experience, index) => (
          <motion.article key={`${experience.company}-${experience.year}`} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .55, delay: index * .08 }} className="experience-card relative ml-10 md:ml-12">
            <span className="absolute -left-[51px] top-6 flex h-10 w-10 items-center justify-center rounded-full border border-violet-400/30 bg-[var(--surface-strong)] text-violet-300 md:-left-[59px]">
              <FiBriefcase />
            </span>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-[.13em] text-violet-400">{experience.year}</p>
              <span className="text-xs text-[var(--muted)]">{experience.company}</span>
            </div>
            <h3 className="text-xl font-semibold text-[var(--text)]">{experience.role}</h3>
            <p className="body-copy mt-3 text-sm">{experience.description}</p>
            <div className="mt-3">{experience.technologies.map((technology) => <span key={technology} className="tech-tag">{technology}</span>)}</div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
