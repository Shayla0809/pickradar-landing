# DESIGN.md — PickRadar 选品雷达 AI 视觉与动效规范

> 本文件由 `high-converting-landing-page` Agent Skill 自动沉淀，用于确保产品官网与后续多页面保持统一质感，彻底摆脱廉价“黑紫 AI 套壳味”。

## 1. 色彩系统（Light Editorial SaaS）
- **主画布背景**：`#FAF9F6`（暖象牙白，长时间阅读不刺眼）
- **卡片表面**：`#FFFFFF`（纯白）搭配 `#E7E5E4`（1px 精致暖灰描边）
- **主文字墨色**：`#111827`（深炭黑，WCAG AAA 对比度）
- **次级说明灰**：`#57534E`（暖石灰）
- **品牌主强调色**：`#059669`（翡翠绿 — 代表正向利润与增长）
- **高亮辅助色**：`#D97706`（琥珀金 — 用于高转化标签与数据徽章）

## 2. 排版与留白
- 标题字重 `800 / 900`，字距紧凑 `tracking-tight`，行高 `1.12`
- 正文字号 `15px – 16px`，行高 `1.7`
- 板块间垂直呼吸感：`py-20` 至 `py-24`

## 3. 动效规范（Emil Kowalski Design Engineering）
- 全局曲线：`cubic-bezier(0.23, 1, 0.32, 1)`（严禁使用 `ease-in`）
- 按钮微交互：`140ms` + `active:scale-[0.97]`
- 卡片悬停：`220ms` 轻微上移 `translateY(-2px)` + 边框高亮
- 全面支持 `prefers-reduced-motion: reduce`
