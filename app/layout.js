import { publicAsset } from "../components/sitePaths";
import "./globals.css";
import FigmaCursor from "../components/FigmaCursor";

export const metadata = {
  icons: publicAsset("/mayun/logo.png"),
  title: "MY DESIGN PORTFOLIO",
  description:
    "MAYUN 的包装与视觉设计作品集。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-full flex flex-col">{children}<FigmaCursor /></body>
    </html>
  );
}
