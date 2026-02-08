"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// 1. 导入所有数据
import enProfile from "@/data/en/profile.json";
import enServices from "@/data/en/services.json";
import enProjects from "@/data/en/projects.json";

import zhProfile from "@/data/zh/profile.json";
import zhServices from "@/data/zh/services.json";
import zhProjects from "@/data/zh/projects.json";

// 2. 定义数据类型 (TypeScript 会自动推断，但为了严谨我们打包一下)
const DATA = {
  en: {
    profile: enProfile,
    services: enServices,
    projects: enProjects,
    // 👇 新增导航栏数据
    navLinks: [
      { name: "About", href: "#about" },
      { name: "Projects", href: "#projects" },
      { name: "Services", href: "#services" },
      { name: "Contact", href: "#contact" }
    ],
    labels: {
      servicesTitle: "Services",
      projectsTitle: "Recent Projects",
      contactBtn: "Contact Me"
    }
  },
  zh: {
    profile: zhProfile,
    services: zhServices,
    projects: zhProjects,
    // 👇 新增中文导航
    navLinks: [
      { name: "关于", href: "#about" },
      { name: "项目", href: "#projects" },
      { name: "服务", href: "#services" },
      { name: "联系", href: "#contact" }
    ],
    labels: {
      servicesTitle: "服务内容",
      projectsTitle: "近期项目",
      contactBtn: "联系我"
    }
  },
};

type Language = "en" | "zh";
type DataContent = typeof DATA.en;

interface LanguageContextType {
  language: Language;
  data: DataContent;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  // 可选：记住用户的选择 (LocalStorage)
  useEffect(() => {
    const saved = localStorage.getItem("app-lang") as Language;
    if (saved) setLanguage(saved);
  }, []);

  const toggleLanguage = () => {
    const newLang = language === "en" ? "zh" : "en";
    setLanguage(newLang);
    localStorage.setItem("app-lang", newLang);
  };

  return (
    <LanguageContext.Provider value={{ language, data: DATA[language], toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

// 3. 这是一个自定义 Hook，方便你在任何页面直接调用数据
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}