import { motion } from "framer-motion";
import type { RegionRisk } from "@/types/risk";
import { StatusBadge } from "@/components/common/status-badge";

export function RiskSummaryCards({ region }: { region: RegionRisk }) {
  const trendText =
    region.sevenDayTrend > 0
      ? `${region.sevenDayTrend}점 상승`
      : region.sevenDayTrend < 0
        ? `${Math.abs(region.sevenDayTrend)}점 하락`
        : "변화 없음";

  const cards = [
    {
      label: "현재 위험도",
      value: `${region.riskScore}점`,
      detail: region.riskLevel,
    },
    {
      label: "최근 7일 변화",
      value: trendText,
      detail: "최근 일주일 기준",
    },
    {
      label: "주의 질환",
      value: region.diseaseType,
      detail: "현재 가장 주의할 항목",
    },
  ];

  return (
    <motion.div
      layout
      className="grid gap-4 md:grid-cols-3"
      transition={{ duration: 0.24, ease: "easeOut" }}
    >
      {cards.map((card, index) => (
        <motion.div
          key={card.label}
          layout
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, delay: index * 0.04, ease: "easeOut" }}
          className="card-surface p-5"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm text-ink">{card.label}</p>
            {index === 0 && <StatusBadge tone={region.riskTone}>{region.riskLevel}</StatusBadge>}
          </div>
          <p className="mt-3 text-2xl font-semibold text-brand-900">{card.value}</p>
          <p className="mt-2 text-sm text-ink">{card.detail}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
