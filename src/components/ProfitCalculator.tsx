"use client";

import { useState } from "react";
import { Calculator, TrendingUp, AlertTriangle, CheckCircle2 } from "lucide-react";

const EXCHANGE_RATE = 7.2;

export default function ProfitCalculator() {
  const [costRmb, setCostRmb] = useState(32);
  const [priceUsd, setPriceUsd] = useState(24.9);
  const [shippingRmb, setShippingRmb] = useState(45);
  const [commissionPct, setCommissionPct] = useState(15);

  const revenueRmb = priceUsd * EXCHANGE_RATE;
  const commissionRmb = revenueRmb * (commissionPct / 100);
  const netProfitRmb = revenueRmb - costRmb - shippingRmb - commissionRmb;
  const marginPct = revenueRmb > 0 ? (netProfitRmb / revenueRmb) * 100 : 0;

  let status = {
    label: "高毛利 · 建议立项测款",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Icon: CheckCircle2,
  };
  if (netProfitRmb <= 0) {
    status = {
      label: "亏损预警 · 请压价或提价",
      badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
      Icon: AlertTriangle,
    };
  } else if (marginPct < 20) {
    status = {
      label: "利润偏薄 · 建议向工厂议价",
      badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
      Icon: TrendingUp,
    };
  }

  const StatusIcon = status.Icon;

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center">
            <Calculator className="w-4 h-4 text-emerald-700" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900">实时利润试算沙盒</h3>
            <p className="text-xs text-stone-500">按参考汇率 1 USD = {EXCHANGE_RATE} RMB 实时估算</p>
          </div>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${status.badgeClass}`}
        >
          <StatusIcon className="w-3.5 h-3.5" />
          {status.label}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3.5 text-sm">
        <div>
          <label className="block text-xs font-medium text-stone-600 mb-1">1688 采购成本 (¥)</label>
          <input
            type="number"
            min="0"
            step="1"
            value={costRmb}
            onChange={(e) => setCostRmb(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-stone-200 bg-stone-50/50 px-3 py-2 text-sm font-semibold text-gray-900 focus:border-emerald-600 focus:bg-white outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-stone-600 mb-1">海外目标售价 ($)</label>
          <input
            type="number"
            min="0"
            step="0.5"
            value={priceUsd}
            onChange={(e) => setPriceUsd(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-stone-200 bg-stone-50/50 px-3 py-2 text-sm font-semibold text-gray-900 focus:border-emerald-600 focus:bg-white outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-stone-600 mb-1">头程 + 尾程物流 (¥)</label>
          <input
            type="number"
            min="0"
            step="1"
            value={shippingRmb}
            onChange={(e) => setShippingRmb(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-stone-200 bg-stone-50/50 px-3 py-2 text-sm font-semibold text-gray-900 focus:border-emerald-600 focus:bg-white outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-stone-600 mb-1">平台佣金 (%)</label>
          <input
            type="number"
            min="0"
            max="50"
            step="1"
            value={commissionPct}
            onChange={(e) => setCommissionPct(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-stone-200 bg-stone-50/50 px-3 py-2 text-sm font-semibold text-gray-900 focus:border-emerald-600 focus:bg-white outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 rounded-xl bg-[#FAF9F6] border border-stone-200 p-4">
        <div>
          <p className="text-[11px] font-medium text-stone-500">折合营收</p>
          <p className="text-base sm:text-lg font-extrabold text-gray-900 mt-0.5">
            ¥{revenueRmb.toFixed(1)}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-medium text-stone-500">单件预估毛利</p>
          <p
            className={`text-base sm:text-lg font-extrabold mt-0.5 ${
              netProfitRmb > 0 ? "text-emerald-700" : "text-rose-600"
            }`}
          >
            {netProfitRmb >= 0 ? `+¥${netProfitRmb.toFixed(1)}` : `-¥${Math.abs(netProfitRmb).toFixed(1)}`}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-medium text-stone-500">毛利率</p>
          <p
            className={`text-base sm:text-lg font-extrabold mt-0.5 ${
              marginPct >= 20 ? "text-emerald-700" : marginPct > 0 ? "text-amber-600" : "text-rose-600"
            }`}
          >
            {marginPct.toFixed(1)}%
          </p>
        </div>
      </div>
    </div>
  );
}
