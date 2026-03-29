"use client";

import { motion } from "framer-motion";
import { Clock3, RefreshCw } from "lucide-react";
import { formatKoreanDateTime } from "@/lib/utils";

export function UpdateStatus({
  generatedAt,
  regionUpdatedAt,
  isRefreshing,
}: {
  generatedAt: string;
  regionUpdatedAt: string;
  isRefreshing: boolean;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="card-surface flex flex-wrap items-center justify-between gap-4 px-4 py-3"
    >
      <div className="flex min-w-0 items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
          <Clock3 className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-brand-900">데이터 반영 상태</p>
          <p className="mt-1 text-sm text-ink">
            기준 시각 {formatKoreanDateTime(generatedAt)}
          </p>
          <p className="mt-1 text-sm text-ink">
            선택 지역 반영 시각 {formatKoreanDateTime(regionUpdatedAt)}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-full bg-brand-50 px-3 py-2 text-sm text-brand-800">
        <motion.span
          animate={{ rotate: isRefreshing ? 180 : 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
        >
          <RefreshCw className="h-4 w-4" />
        </motion.span>
        <span>{isRefreshing ? "갱신 중입니다" : "최신 데이터 기준"}</span>
      </div>
    </motion.div>
  );
}
