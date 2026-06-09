import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "毛茸间 | 宠物洗护店",
  description:
    "毛茸间是一家温和、透明、可预约的宠物洗护店，提供猫犬洗护、造型修剪、皮毛养护和幼宠适应服务。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
