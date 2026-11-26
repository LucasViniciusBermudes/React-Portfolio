import profilePic from "../assets/LucasViniciusProfile.webp";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { FiArrowDownRight, FiDownload } from "react-icons/fi";

const introVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section
      id="top"
      className="section-shell relative grid min-h-[570px] items-center gap-14 py-12 lg:grid-cols-[1.1fr_.9fr] lg:py-20"
    >
      <div className="hero-glow" aria-hidden="true" />
      <div className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left">
        <motion.span
          custom={0.05}
          variants={introVariants}
          initial="hidden"
          animate="visible"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-400/5 px-4 py-2 text-xs font-semibold uppercase tracking-[.2em] text-violet-300"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-violet-400" />
          {t("hero.eyebrow")}
        </motion.span>
        <motion.h1
          custom={0.16}
          variants={introVariants}
          initial="hidden"
          animate="visible"
          className="hero-title max-w-3xl"
        >
          {t("hero.greeting")}
          <br />
          <span className="gradient-text">{t("hero.name")}</span>
        </motion.h1>
        <motion.p
          custom={0.3}
          variants={introVariants}
          initial="hidden"
          animate="visible"
          className="mt-6 text-xl font-medium text-[var(--text)] sm:text-2xl"
        >
          {t("hero.jobTitle")}
        </motion.p>
        <motion.p
          custom={0.42}
          variants={introVariants}
          initial="hidden"
          animate="visible"
          className="body-copy mt-5 max-w-xl text-base sm:text-lg"
        >
          {t("hero.description")}
        </motion.p>
        <motion.div
          custom={0.56}
          variants={introVariants}
          initial="hidden"
          animate="visible"
          className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start"
        >
          <a href="#projects" className="primary-button">
            {t("hero.projectsCta")} <FiArrowDownRight />
          </a>
          <a
            href="/assets/CV_LucasVinicius.pdf"
            download
            className="secondary-button"
          >
            <FiDownload /> {t("contacts.cv")}
          </a>
        </motion.div>
        <motion.div
          custom={0.68}
          variants={introVariants}
          initial="hidden"
          animate="visible"
          className="mt-8 flex items-center gap-3 text-sm text-[var(--muted)]"
        >
          <span className="h-px w-9 bg-violet-400/50" />
          {t("hero.location")}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.88, rotate: 3 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{
          duration: 1,
          delay: 0.25,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative mx-auto w-full max-w-[350px] lg:max-w-[390px]"
      >
        <motion.div
          className="relative"
          animate={{ y: [0, -9, 0] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <motion.div
            className="absolute -inset-8 rounded-full bg-violet-600/15 blur-3xl"
            animate={{
              opacity: [0.45, 0.8, 0.45],
              scale: [0.94, 1.06, 0.94],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <div className="profile-orbit" aria-hidden="true" />

          <div className="profile-frame">
            <img src={profilePic} alt="Lucas Vinicius" draggable={false} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="surface-card absolute -bottom-5 -left-5 hidden px-4 py-3 sm:block"
        >
          <span className="block text-xs text-[var(--muted)]">
            {t("hero.focusLabel")}
          </span>
          <span className="mt-1 block text-sm font-semibold text-[var(--text)]">
            React · TypeScript · UI
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
