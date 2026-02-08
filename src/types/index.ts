// src/types/index.ts

export interface Project {
  id: string;
  title: string;
  category: string; // 例如: "Web App", "Automation", "Mobile"
  description: string;
  techStack: string[]; // 例如: ["Next.js", "Node.js"]
  image?: string; // 图片路径 (可选)
  repoLink?: string; // GitHub 链接
  demoLink?: string; // 演示链接
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // 对应 Lucide 图标的名字
}

export interface Profile {
  name: string;
  role: string;
  bio: string;
  email: string;
  socials: {
    github?: string;
    linkedin?: string;
    twitter?: string;
  };
}