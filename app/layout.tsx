import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "frontend2aiagent.com",
  description:
    "帮助前端工程师转型为 AI Agent 工程师，构建全栈、模型、编排与面试训练的实战知识体系。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
