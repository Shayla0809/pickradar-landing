"use client";

import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  Clock,
  Compass,
  Layers,
  MessageSquareWarning,
  Radar,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
  Users,
} from "lucide-react";
import ProfitCalculator from "@/components/ProfitCalculator";

const BENEFITS = [
  {
    metric: "10 分钟 → 30 秒",
    title: "选品核价效率提升 20 倍",
    desc: "告别手工翻 1688 比价和按计算器，浏览商品页时自动匹配同款供应链底价与运费模板。",
    icon: Clock,
  },
  {
    metric: "毛利率 +12%",
    title: "提前拦截隐性亏损品",
    desc: "把抛重体积费、平台佣金、退货率折损全部算在立项前，拒绝上架才发现“卖一单亏一单”。",
    icon: TrendingUp,
  },
  {
    metric: "差评归因准确率 94%",
    title: "从竞品差评里挖爆款改良点",
    desc: "自动聚合同类目 Top 20 竞品差评，提炼买家高频吐槽点，直接生成向工厂改款的打样清单。",
    icon: MessageSquareWarning,
  },
];

const PERSONAS = [
  {
    role: "一人公司 / 兼职独立卖家",
    before: "下班后人工扒表格算利润，每周最多看 10 个品，还经常算漏头程运费。",
    after: "打开 PickRadar 利润沙盒与插件联动，1 小时精准筛出 3 个高毛利蓝海品。",
    icon: Users,
  },
  {
    role: "Takealot / 亚马逊精品运营",
    before: "写选品立项报告全靠拍脑袋，老板一问竞品痛点和差异化就答不上来。",
    after: "一键生成带竞品差评聚类图与利润敏感度分析的立项报告，过审率翻倍。",
    icon: Store,
  },
  {
    role: "多店铺跨境选品团队",
    before: "选品资料散落在本地 Excel 和微信群，同一个品不同运营重复测款。",
    after: "选品评分结果直推飞书多维表格，全团队共享供应链底价与历史测款结论。",
    icon: Layers,
  },
];

const FEATURES = [
  {
    tag: "01 · 供应链同款穿透",
    title: "海外爆款一键反查 1688 源头厂价",
    desc: "自动识别商品规格、重量与包装尺寸，智能匹配 1688 实力商家起批量与阶梯报价，剔除中间贸易商水分。",
    icon: Compass,
  },
  {
    tag: "02 · 精细化利润建模",
    title: "全链路成本项自动带入测算",
    desc: "内置空运/海运抛重公式、平台类目佣金、广告 ACOS 预留与汇率波动缓冲，立项阶段即锁定安全利润线。",
    icon: BarChart3,
  },
  {
    tag: "03 · AI 差评痛点挖掘",
    title: "千条海外真实评论秒级提炼改款建议",
    desc: "自动过滤水军评论，按「材质做工 / 尺寸偏差 / 配件缺失 / 物流破损」四大维度生成可执行产品改良清单。",
    icon: Sparkles,
  },
  {
    tag: "04 · 飞书 / 表格无缝协同",
    title: "选品库一键同步飞书多维表格",
    desc: "选中的潜力品直接推送至飞书或导出标准 CSV，采购、美工、运营在同一张看板上无缝接力推进上线。",
    icon: ShieldCheck,
  },
];

const TESTIMONIALS = [
  {
    quote:
      "以前我们团队测一个家居新品光算抛重运费和查差评就要半天，用 PickRadar 后 5 分钟就能出立项评估表，上季度避开了 4 个看似高销量实则微亏的红海品。",
    author: "林致远",
    role: "南非 Takealot 精品店铺负责人 · 月销 80 万+",
  },
  {
    quote:
      "最喜欢它的差评 pain-point 提炼功能，帮我发现一款厨房置物架老外普遍嫌吸盘不稳，我让 1688 工厂加了个免钉胶配件，上线第二个月就冲到小类目第 3。",
    author: "陈思琪",
    role: "亚马逊北美站独立卖家",
  },
  {
    quote:
      "直接能把测算结果推进我们公司的飞书多维表格，采购同事打开飞书就能看到目标拿货价和改款要求，沟通成本降了一半以上。",
    author: "周明辉",
    role: "深圳跨境供应链选品主管",
  },
];

const INTEGRATIONS = [
  "1688 源头货源",
  "Amazon 亚马逊",
  "Takealot 南非站",
  "Shopify 独立站",
  "飞书多维表格",
  "Excel / CSV 导出",
];

const PRICING = [
  {
    name: "Starter 起步版",
    monthly: 0,
    annual: 0,
    desc: "适合刚起步验证选品流程的个人卖家",
    features: [
      "不限次实时利润沙盒测算",
      "每日 10 次 1688 同款比价查询",
      "每月 5 份 AI 竞品差评分析报告",
      "标准 CSV 本地导出",
    ],
    cta: "免费开始测款",
    highlighted: false,
  },
  {
    name: "Pro 专业卖家版",
    monthly: 99,
    annual: 79,
    desc: "适合持续上新、追求稳定毛利的精品运营",
    features: [
      "不限次 1688 供应链同款反查",
      "每月 200 份 AI 差评深度改款报告",
      "支持空运/海运抛重与多站点佣金模板",
      "一键同步飞书多维表格选品库",
      "7 天无理由全额退款保障",
    ],
    cta: "立即开启 7 天试用",
    highlighted: true,
  },
  {
    name: "Team 团队协作版",
    monthly: 299,
    annual: 239,
    desc: "适合多店铺跨境团队共享选品资产",
    features: [
      "包含 5 个运营/采购协作席位",
      "不限次 AI 差评与蓝海选品雷达",
      "团队共享查重库（防内部重复测款）",
      "专属 Webhook 对接内部 ERP / 飞书群",
    ],
    cta: "预约团队演示",
    highlighted: false,
  },
];

const FAQS = [
  {
    q: "PickRadar 支持哪些跨境电商平台？南非 Takealot 能用吗？",
    a: "支持！除了亚马逊北美/欧洲站与 Shopify 独立站外，PickRadar 专门针对 Takealot 等新兴蓝海平台内置了对应的佣金阶梯与物流体积重测算模板。",
  },
  {
    q: "1688 供应链底价数据准确吗？能不能自定义物流报价？",
    a: "系统会抓取 1688 源头厂家的真实阶梯报价作为参考，同时所有运费单价、汇率、退货预留比例都支持按您合作货代的真实报价一键保存为默认模板。",
  },
  {
    q: "不会写代码也能接入飞书多维表格吗？",
    a: "完全不需要写代码。在 Pro 专业版后台粘贴您的飞书表格链接完成一次授权后，每次测算完心仪产品只需点一下“同步到飞书”即可自动建档。",
  },
  {
    q: "免费版和专业版有什么核心区别？可以随时取消吗？",
    a: "免费版即可无限使用利润沙盒并体验基础 AI 差评分析；如果您每天需要批量看 20 个以上新品或需要团队飞书同步，升级 Pro 版更划算，且支持随时在后台一键取消续费。",
  },
];

export default function PickRadarLandingPage() {
  const [annual, setAnnual] = useState(true);
  const [trialMessage, setTrialMessage] = useState("");

  function handleAction(planName: string) {
    setTrialMessage(`已为您选中「${planName}」，欢迎在上方实时利润沙盒直接体验核心测算能力！`);
    const heroEl = document.getElementById("calculator");
    heroEl?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-gray-900">
      {/* 1. Navbar */}
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF9F6]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2 shrink-0 whitespace-nowrap">
            <span className="w-8 h-8 rounded-lg bg-emerald-700 text-white flex items-center justify-center shrink-0">
              <Radar className="w-4 h-4" />
            </span>
            <span className="font-extrabold text-base sm:text-lg tracking-tight text-gray-900">
              PickRadar <span className="text-emerald-700 hidden sm:inline">选品雷达</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
            <a href="#benefits" className="hover:text-gray-900 transition-colors">
              核心收益
            </a>
            <a href="#features" className="hover:text-gray-900 transition-colors">
              产品功能
            </a>
            <a href="#pricing" className="hover:text-gray-900 transition-colors">
              定价方案
            </a>
            <a href="#faq" className="hover:text-gray-900 transition-colors">
              常见问题
            </a>
          </nav>

          <a
            href="#pricing"
            className="btn-press whitespace-nowrap shrink-0 rounded-xl bg-gray-900 hover:bg-gray-800 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white"
          >
            免费开始测款
          </a>
        </div>
      </header>

      {/* 2. Hero (3-Question Rule: Who / Problem / Outcome) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 animate-enter">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-800">
              <Sparkles className="w-3.5 h-3.5" />
              <span>专为跨境电商独立卖家 &amp; 精品选品团队打造</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 leading-[1.12]">
              别等货发出去才发现亏钱——
              <span className="text-emerald-700 block mt-2">
                3 分钟看透货源底价、真实毛利与竞品痛点
              </span>
            </h1>

            <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
              面向亚马逊、Takealot 与独立站卖家：打通 1688 核价、头程物流抛重测算与 AI 差评挖掘，
              让每一次上新都有数据兜底，把选品成功率提升 2 倍以上。
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#pricing"
                className="btn-press rounded-xl bg-emerald-700 hover:bg-emerald-800 px-6 py-3.5 text-sm font-bold text-white inline-flex items-center gap-2"
              >
                免费开始选品测款
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#features"
                className="btn-press rounded-xl border border-stone-300 bg-white hover:bg-stone-50 px-6 py-3.5 text-sm font-semibold text-gray-800"
              >
                查看核心工作流
              </a>
            </div>

            {trialMessage && (
              <p className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                {trialMessage}
              </p>
            )}
          </div>

          <div id="calculator" className="lg:col-span-6 animate-enter">
            <ProfitCalculator />
          </div>
        </div>
      </section>

      {/* 3. Benefits */}
      <section id="benefits" className="border-y border-stone-200 bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">WHY PICKRADAR</p>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
              不是多一张表格，而是直接帮你避开亏损坑
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BENEFITS.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="card-lift rounded-2xl border border-stone-200 bg-[#FAF9F6] p-6 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {b.metric}
                    </span>
                    <Icon className="w-5 h-5 text-stone-500" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{b.title}</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Use Cases / For Who */}
      <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">FOR WHO</p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
            无论你是兼职单干还是精品团队，都能立刻提效
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PERSONAS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.role}
                className="card-lift rounded-2xl border border-stone-200 bg-white p-6 space-y-4"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-stone-100 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-gray-800" />
                  </div>
                  <h3 className="font-bold text-base text-gray-900">{p.role}</h3>
                </div>
                <div className="space-y-2.5 text-sm">
                  <div className="rounded-xl bg-stone-50 border border-stone-200/80 p-3">
                    <span className="text-[11px] font-bold text-stone-500 block mb-1">过去做法</span>
                    <p className="text-stone-600 leading-relaxed">{p.before}</p>
                  </div>
                  <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3">
                    <span className="text-[11px] font-bold text-emerald-700 block mb-1">使用 PickRadar 后</span>
                    <p className="text-gray-800 font-medium leading-relaxed">{p.after}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Features */}
      <section id="features" className="border-y border-stone-200 bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">FEATURES</p>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
              从“找货源”到“定改良方案”的四步闭环
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="card-lift rounded-2xl border border-stone-200 bg-[#FAF9F6] p-7 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-md">
                      {f.tag}
                    </span>
                    <Icon className="w-5 h-5 text-emerald-700" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{f.title}</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">TESTIMONIALS</p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
            一线跨境卖家真实反馈
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.author}
              className="card-lift rounded-2xl border border-stone-200 bg-white p-6 flex flex-col justify-between gap-5"
            >
              <p className="text-sm text-gray-700 leading-relaxed">“{t.quote}”</p>
              <div className="border-t border-stone-100 pt-4">
                <p className="font-bold text-sm text-gray-900">{t.author}</p>
                <p className="text-xs text-stone-500 mt-0.5">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Integrations */}
      <section className="border-y border-stone-200 bg-white py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <p className="text-xs font-bold uppercase tracking-widest text-stone-500">
            无缝兼容你每天都在用的跨境平台与协作工具
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {INTEGRATIONS.map((item) => (
              <span
                key={item}
                className="rounded-xl border border-stone-200 bg-[#FAF9F6] px-4 py-2 text-sm font-semibold text-gray-800"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Pricing */}
      <section id="pricing" className="py-20 max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">PRICING</p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
            透明定价，避免一次亏损就已回本
          </h2>

          <div className="inline-flex items-center rounded-xl border border-stone-200 bg-white p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`btn-press px-3.5 py-1.5 rounded-lg cursor-pointer ${
                !annual ? "bg-gray-900 text-white" : "text-stone-600"
              }`}
            >
              按月付费
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`btn-press px-3.5 py-1.5 rounded-lg cursor-pointer inline-flex items-center gap-1.5 ${
                annual ? "bg-emerald-700 text-white" : "text-stone-600"
              }`}
            >
              按年付费
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">
                省 20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRICING.map((tier) => {
            const price = annual ? tier.annual : tier.monthly;
            return (
              <div
                key={tier.name}
                className={`card-lift rounded-2xl p-7 flex flex-col justify-between gap-6 border ${
                  tier.highlighted
                    ? "bg-white border-emerald-600 shadow-lg shadow-emerald-900/5"
                    : "bg-white border-stone-200"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg text-gray-900">{tier.name}</h3>
                    {tier.highlighted && (
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        最多卖家选择
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-gray-900">¥{price}</span>
                    <span className="text-sm text-stone-500">/月</span>
                  </div>
                  <p className="text-xs text-stone-500">{tier.desc}</p>
                  <ul className="space-y-2.5 pt-2">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-sm text-gray-700">
                        <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleAction(tier.name)}
                  className={`btn-press w-full py-3 rounded-xl text-sm font-bold cursor-pointer ${
                    tier.highlighted
                      ? "bg-emerald-700 hover:bg-emerald-800 text-white"
                      : "bg-stone-100 hover:bg-stone-200 text-gray-900"
                  }`}
                >
                  {tier.cta}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. FAQ */}
      <section id="faq" className="border-t border-stone-200 bg-white py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">FAQ</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">常见问题解答</h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-stone-200 bg-[#FAF9F6] p-5"
              >
                <summary className="cursor-pointer font-bold text-gray-900 flex items-center justify-between gap-4 list-none">
                  <span>{item.q}</span>
                  <ChevronDown className="w-4 h-4 text-stone-500 shrink-0 group-open:rotate-180 transition-transform duration-200" />
                </summary>
                <p className="mt-3 text-sm text-stone-600 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto rounded-3xl bg-gray-900 text-white p-8 sm:p-14 text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            把选品时间花在确定性更高的爆款上
          </h2>
          <p className="text-sm sm:text-base text-stone-300 max-w-xl mx-auto leading-relaxed">
            立即打开上方免费试算沙盒或启用 PickRadar，3 分钟完成下一个潜力的供应链核价与痛点评估。
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => handleAction("Pro 专业卖家版")}
              className="btn-press rounded-xl bg-emerald-600 hover:bg-emerald-500 px-6 py-3.5 text-sm font-bold text-white inline-flex items-center gap-2 cursor-pointer"
            >
              免费体验全部核心功能
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 11. Footer */}
      <footer className="border-t border-stone-200 bg-[#FAF9F6] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div className="flex items-center gap-2 font-semibold text-gray-800">
            <Radar className="w-4 h-4 text-emerald-700" />
            <span>PickRadar 选品雷达 AI · 让每次跨境选品都有数据兜底</span>
          </div>
          <p>© 2026 PickRadar AI · Built with Next.js + Agent Skill (P05)</p>
        </div>
      </footer>
    </div>
  );
}
