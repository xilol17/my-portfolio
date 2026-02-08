"use client";

import Navbar from "@/components/Navbar";
import Skills from "@/components/Skills"; // 👈 引入
import Timeline from "@/components/Timeline"; // 👈 引入
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import { Mail, MessageCircle, Github, Linkedin, ArrowRight } from "lucide-react";

export default function Home() {
  const { data, language } = useLanguage(); // 👈 加上 language
  const { profile, services, projects, labels } = data;

  return (
    <main className="min-h-screen transition-colors duration-300 relative">
      <Navbar />
      
      {/* 背景层 (保持不变) */}
      <div className="fixed inset-0 -z-10 h-full w-full bg-white dark:bg-[#0B1120]">
         {/* ... 之前的背景代码 ... */}
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
         <div className="absolute top-0 z-[-2] h-screen w-screen bg-white dark:bg-[#0B1120] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(56,189,248,0.15),rgba(255,255,255,0))]"></div>
      </div>

      <div className="pt-32 px-8 max-w-7xl mx-auto">
        
        {/* 1. Hero Section */}
        <section id="about" className="mb-32 scroll-mt-28">
           {/* ... 之前的 Hero 代码 ... */}
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h1 className="text-6xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">{profile.name}</h1>
              <h2 className="text-2xl font-mono mb-6 text-slate-700 dark:text-slate-200">{profile.role}</h2>
              <p className="max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400 mb-8">{profile.bio}</p>
              
              {/* 👇 建议在这里加一个 Resume 下载按钮 */}
              {/* <a href="/resume.pdf" download className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-lg shadow-blue-500/30">
                 Download Resume / CV
              </a> */}
           </motion.div>
        </section>

        {/* 2. Skills Section (新增) */}
        <Skills />

        {/* 3. Timeline Section (新增) */}
        <Timeline />

        {/* 4. Projects Section */}
        <section id="projects" className="mb-32 scroll-mt-28">
           {/* ... 之前的 Projects 代码 ... */}
           {/* 记得把之前的 map 代码复制回来 */}
           <h2 className="text-3xl font-bold mb-8 text-slate-800 dark:text-white border-l-4 border-green-500 pl-4">{labels.projectsTitle}</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project: any, index: number) => (
              <motion.div key={project.id} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }} className="p-6 rounded-xl transition-all duration-300 bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:shadow-xl hover:border-green-500/30">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{project.title}</h3>
                  <span className="text-xs font-mono px-2 py-1 rounded bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">{project.category}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech: string) => (
                    <span key={tech} className="text-xs font-medium px-2 py-1 rounded bg-blue-50 text-blue-600 border border-blue-100 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800/30">{tech}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 5. Services Section */}
        <section id="services" className="mb-32 scroll-mt-28">
           {/* ... 之前的 Services 代码 ... */}
           <h2 className="text-3xl font-bold mb-8 text-slate-800 dark:text-white border-l-4 border-blue-500 pl-4">{labels.servicesTitle}</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service: any, index: number) => (
              <motion.div key={service.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }} className="p-6 rounded-xl transition-all duration-300 bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:shadow-lg hover:border-blue-500/30 hover:-translate-y-1">
                <h3 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">{service.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 6. Contact Section (可以简单写一个) */}
        <section id="contact" className="mb-32 scroll-mt-28">
          <h2 className="text-3xl font-bold mb-8 text-slate-800 dark:text-white border-l-4 border-pink-500 pl-4">
            {labels.contactBtn}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* ✉️ Email Card */}
            <motion.a 
              href={`mailto:${profile.email}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group p-8 rounded-2xl border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-white/5 
                         hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition-all cursor-pointer flex flex-col justify-between h-full"
            >
              <div>
                <div className="mb-4 p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg w-fit text-blue-600 dark:text-blue-400">
                  <Mail size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Email Me</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  {language === "en" ? "For project inquiries or just to say hi." : "项目咨询或商务合作，欢迎来信。"}
                </p>
              </div>
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold group-hover:gap-4 transition-all">
                {profile.email} <ArrowRight size={18} />
              </div>
            </motion.a>

            {/* 💬 WhatsApp Card */}
            <motion.a 
              href={profile.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group p-8 rounded-2xl border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-white/5 
                         hover:border-green-500 hover:shadow-lg hover:shadow-green-500/20 transition-all cursor-pointer flex flex-col justify-between h-full"
            >
              <div>
                <div className="mb-4 p-3 bg-green-100 dark:bg-green-900/30 rounded-lg w-fit text-green-600 dark:text-green-400">
                  <MessageCircle size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">WhatsApp</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  {language === "en" ? "Let's chat directly. Fast response." : "直接在线沟通，快速响应。"}
                </p>
              </div>
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-semibold group-hover:gap-4 transition-all">
                Chat on WhatsApp <ArrowRight size={18} />
              </div>
            </motion.a>

          </div>

          {/* Social Links (底部再放一行小图标，作为补充) */}
          <div className="mt-12 flex justify-center gap-6">
             {profile.socials.github && (
               <a href={profile.socials.github} target="_blank" className="text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors">
                 <Github size={24} />
               </a>
             )}
             {profile.socials.linkedin && (
               <a href={profile.socials.linkedin} target="_blank" className="text-slate-400 hover:text-blue-600 transition-colors">
                 <Linkedin size={24} />
               </a>
             )}
          </div>
          
          <p className="text-center text-slate-400 text-sm mt-8">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
        </section>

      </div>
    </main>
  );
}