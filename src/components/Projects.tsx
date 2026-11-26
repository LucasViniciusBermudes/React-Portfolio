import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";

const VISIBLE_PROJECTS = 6;

type Project = {
  url?: string;
  githubUrl?: string;
  title: string;
  image: string;
  description: string;
  technologies: string[];
};

const Projects = () => {
  const { t } = useTranslation();
  const [showAll, setShowAll] = useState(false);
  const projects = t("projects.project", { returnObjects: true }) as Project[];
  const visibleProjects = showAll ? projects : projects.slice(0, VISIBLE_PROJECTS);

  return (
    <section id="projects" className="section-shell">
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="section-heading"
      >
        {t("projects.title")}
      </motion.h2>

      <motion.div layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.title}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{
                duration: 0.45,
                delay: index < VISIBLE_PROJECTS ? index * 0.045 : 0,
              }}
              whileHover={{ y: -5 }}
              className="project-card flex flex-col"
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-image-wrap relative mb-5 block"
                aria-label={`${t("projects.openProject")}: ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  draggable={false}
                />
                <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur">
                  <FiArrowUpRight />
                </span>
              </a>

              <div className="flex flex-1 flex-col">
                <h3 className="text-lg font-semibold text-[var(--text)]">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-violet-400"
                  >
                    {project.title}
                  </a>
                </h3>

                <p className="body-copy mt-2 flex-1 text-sm">
                  {project.description}
                </p>

                <div className="mt-4">
                  {project.technologies.map((technology) => (
                    <span key={technology} className="tech-tag">
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="project-actions mt-5">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link project-link-primary"
                    >
                      <FiArrowUpRight aria-hidden="true" />
                      <span>{t("projects.liveDemo")}</span>
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link project-link-secondary"
                    >
                      <FiGithub aria-hidden="true" />
                      <span>{t("projects.sourceCode")}</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {projects.length > VISIBLE_PROJECTS && (
        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((current) => !current)}
            aria-expanded={showAll}
            className="secondary-button cursor-pointer"
          >
            {showAll ? t("projects.showLess") : t("projects.showMore")}
          </button>
        </div>
      )}
    </section>
  );
};

export default Projects;
