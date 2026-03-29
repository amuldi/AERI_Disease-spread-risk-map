import { motion } from "framer-motion";
import type { RegionRisk } from "@/types/risk";
import { StatusBadge } from "@/components/common/status-badge";

const guidanceByLevel = {
  낮음: "가벼운 외출은 가능하지만 기본 위생 수칙은 계속 지켜 주세요.",
  보통: "사람이 많은 실내 공간에서는 마스크와 손 위생을 챙겨 주세요.",
  높음: "밀집 공간 방문을 줄이고 호흡기 증상이 있으면 외출을 미뤄 주세요.",
  "매우 높음": "민감군은 장시간 외출을 피하고 실내 환기와 마스크 착용을 우선해 주세요.",
};

export function GuidanceBanner({ region }: { region: RegionRisk }) {
  return (
    <motion.section
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="card-surface bg-brand-900 p-6 text-white"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-brand-100">현재 무엇을 하면 좋을까요?</p>
          <h2 className="mt-2 text-2xl font-semibold">{region.province} {region.city}</h2>
        </div>
        <StatusBadge tone={region.riskTone} className="bg-white text-brand-900">
          {region.riskLevel}
        </StatusBadge>
      </div>
      <p className="mt-4 text-base leading-7 text-white/85">
        {guidanceByLevel[region.riskLevel]}
      </p>
    </motion.section>
  );
}
