import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/components/ThemeProvider"; // 引入刚才写的组件

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tian Xi | Portfolio",
  description: "Software Engineer & Full Stack Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning> 
      {/* suppressHydrationWarning 是为了防止黑白模式切换时的警告，这是 Next.js 官方推荐做法 */}
      <body className={`${inter.className} bg-gray-50 text-gray-900 dark:bg-slate-950 dark:text-gray-100 transition-colors duration-300`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark" // 默认深色，符合科技感
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            {/* Navbar 稍后会加在这里 */}
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}