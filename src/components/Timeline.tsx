"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function Timeline() {
  const { data } = useLanguage();
  const { profile } = data;

  return (
    <section id="experience" className="mb-32 scroll-mt-28">
      <h2 className="text-3xl font-bold mb-10 text-slate-800 dark:text-white border-l-4 border-orange-500 pl-4">
        Experience & Education
      </h2>
      
      <div className="relative border-l-2 border-gray-200 dark:border-gray-700 ml-3 space-y-12">
        {profile.timeline?.map((item: any, index: number) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
            className="relative pl-8"
          >
            {/* 时间轴上的圆点 */}
            <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-orange-500 border-4 border-white dark:border-[#0B1120]"></span>
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{item.title}</h3>
              <span className="text-sm font-mono text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-900/20 px-2 py-1 rounded w-fit mt-1 sm:mt-0">
                {item.year}
              </span>
            </div>
            <p className="text-md font-medium text-slate-600 dark:text-slate-400 mb-2">{item.company}</p>
            <p className="text-slate-500 dark:text-slate-500 text-sm leading-relaxed max-w-2xl">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}