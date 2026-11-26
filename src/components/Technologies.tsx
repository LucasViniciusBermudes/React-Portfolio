import { RiReactjsLine, RiTailwindCssFill } from "react-icons/ri";
import { TbBrandNextjs } from "react-icons/tb";
import { FaNodeJs, FaAngular, FaSass, FaPython } from "react-icons/fa";
import { SiTypescript, SiJavascript, SiPostgresql } from "react-icons/si";
import type { IconType } from "react-icons";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

const technologies: { name: string; icon: IconType; color: string }[] = [
  { name: "React", icon: RiReactjsLine, color: "text-sky-400" },
  { name: "Next.js", icon: TbBrandNextjs, color: "text-[var(--text)]" },
  { name: "Angular", icon: FaAngular, color: "text-red-500" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-500" },
  { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
  { name: "Tailwind CSS", icon: RiTailwindCssFill, color: "text-teal-400" },
  { name: "SCSS", icon: FaSass, color: "text-pink-400" },
  { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
  { name: "Python", icon: FaPython, color: "text-yellow-300" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "text-sky-300" },
];

const Technologies = () => {
  const { t } = useTranslation();

  return (
    <section id="technologies" className="section-shell">
      <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6 }} className="section-heading">{t("technologies.title")}</motion.h2>
      <motion.div variants={{ hidden: {}, visible: { transition: { staggerChildren: .07 } } }} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }} className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {technologies.map(({ name, icon: Icon, color }) => (
          <motion.div key={name} variants={{ hidden: { opacity: 0, y: 22, scale: .94 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: .45 } } }} whileHover={{ y: -7, scale: 1.035 }} whileTap={{ scale: .98 }} className="tech-card">
            <Icon className={`text-5xl ${color}`} aria-hidden="true" />
            <span className="text-center text-sm font-medium">{name}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Technologies;
