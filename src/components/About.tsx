import { motion } from "motion/react";
import { lazy, Suspense } from "react";
import { useTranslation } from "react-i18next";

const DevAnimation = lazy(() => import("../components/DevAnimation"));

const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="section-shell">
      <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .4 }} transition={{ duration: .65 }} className="section-heading">
        {t("about.title1")} <span>{t("about.title2")}</span>
      </motion.h2>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -35 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7 }} className="surface-card flex min-h-[300px] items-center justify-center p-5">
          <Suspense fallback={<div className="aspect-square w-full max-w-sm" />}>
            <DevAnimation />
          </Suspense>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 35 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7, delay: .1 }}>
          <p className="body-copy text-justify text-base">{t("about.description")}</p>
          <div className="mt-7 grid grid-cols-2 gap-3">
            {["about.highlights.first", "about.highlights.second"].map((key) => (
              <div key={key} className="rounded-xl border border-[var(--border)] bg-[var(--purple-soft)] p-4">
                <span className="block text-sm font-semibold text-[var(--text)]">{t(key)}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
