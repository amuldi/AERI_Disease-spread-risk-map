"use client";

import { motion } from "framer-motion";
import { Download, Share2 } from "lucide-react";
import type { RegionRisk } from "@/types/risk";
import { StatusBadge } from "@/components/common/status-badge";

type RegionDetailPanelProps = {
  region: RegionRisk;
  onShare: () => void;
  onDownload: () => void;
};

export function RegionDetailPanel({
  region,
  onShare,
  onDownload,
}: RegionDetailPanelProps) {
  return (
    <motion.aside
      key={region.id}
      layout
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="card-surface p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-ink">지역 상세 정보</p>
          <h3 className="mt-1 text-2xl font-semibold text-brand-900">
            {region.province} {region.city}
          </h3>
        </div>
        <StatusBadge tone={region.riskTone}>{region.riskLevel}</StatusBadge>
      </div>

      <div className="mt-5 rounded-[24px] bg-brand-50 p-4">
        <p className="text-sm text-ink">주요 원인</p>
        <ul className="mt-3 space-y-2 text-sm text-brand-900">
          {region.causes.map((cause) => (
            <li key={cause}>• {cause}</li>
          ))}
        </ul>
      </div>

      <div className="mt-5 rounded-[24px] bg-white p-4 ring-1 ring-brand-100">
        <p className="text-sm text-ink">권장 행동</p>
        <ul className="mt-3 space-y-2 text-sm text-brand-900">
          {region.recommendedActions.map((action) => (
            <li key={action}>• {action}</li>
          ))}
        </ul>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={onShare}
          className="pressable flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-900 px-4 text-sm font-semibold text-white hover:bg-brand-800"
        >
          <Share2 className="h-4 w-4" />
          안내 공유
        </button>
        <button
          type="button"
          onClick={onDownload}
          className="pressable flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-50 px-4 text-sm font-semibold text-brand-900 hover:bg-brand-100"
        >
          <Download className="h-4 w-4" />
          데이터 저장
        </button>
      </div>
    </motion.aside>
  );
}
