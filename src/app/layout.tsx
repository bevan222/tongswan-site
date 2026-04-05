import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tongswan — 你的 AI 辦公室團隊",
  description:
    "用 AI Agent 團隊取代傳統政治人物服務辦公室人力，專為台灣地方民意代表設計的智慧辦公系統。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@300;400;500;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
