import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PickRadar 选品雷达 AI | 跨境电商智能选品与实时利润测算平台",
  description:
    "帮助亚马逊、Takealot 与独立站卖家 3 分钟完成 1688 货源核价、头程物流测算与竞品差评痛点提取，告别盲目铺货亏损。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen antialiased overflow-x-hidden selection:bg-emerald-100 selection:text-emerald-950">
        {children}
      </body>
    </html>
  );
}
