"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function Skills() {
  const { data } = useLanguage();
  const { profile } = data;

  // 动画变体：让标签一个接一个弹出来
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1 // 每个延迟 0.1秒
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="mb-32 scroll-mt-28">
      <h2 className="text-3xl font-bold mb-8 text-slate-800 dark:text-white border-l-4 border-purple-500 pl-4">
        Tech Stack
      </h2>
      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="flex flex-wrap gap-3"
      >
        {profile.skills?.map((skill: string) => (
          <motion.span
            key={skill}
            variants={item}
            className="px-5 py-3 rounded-lg text-sm font-semibold tracking-wide
                       bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10
                       text-slate-700 dark:text-slate-200 shadow-sm
                       hover:scale-105 hover:border-purple-500/50 hover:text-purple-600 dark:hover:text-purple-400
                       transition-all cursor-default"
          >
            {skill}
          </motion.span>
        ))}
      </motion.div>
    </section>
  );
}