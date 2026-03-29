"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type TrendChartProps = {
  data: number[];
  range: 7 | 30;
  onChangeRange: (range: 7 | 30) => void;
  hasData: boolean;
};

export function TrendChart({
  data,
  range,
  onChangeRange,
  hasData,
}: TrendChartProps) {
  const chartData = data.map((score, index) => ({
    label: `${index + 1}일`,
    score,
  }));

  return (
    <motion.section
      layout
      transition={{ duration: 0.26, ease: "easeOut" }}
      className="card-surface p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-ink">위험도 추세</p>
          <h3 className="mt-1 text-xl font-semibold text-brand-900">
            최근 {range}일 위험도 변화
          </h3>
        </div>
        <div className="flex gap-2">
          {[7, 30].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onChangeRange(item as 7 | 30)}
              className={`pressable min-h-10 rounded-full px-4 text-sm font-semibold ${
                range === item
                  ? "bg-brand-900 text-white"
                  : "bg-brand-50 text-brand-800"
              }`}
            >
              최근 {item}일
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {hasData ? (
          <motion.div
            key={`chart-${range}-${chartData.length}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mt-4 h-64"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid stroke="#d9e4e2" strokeDasharray="3 3" />
                <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
                <Tooltip
                  formatter={(value) => [`${value ?? 0}점`, "위험도"]}
                  labelFormatter={(label) => `${label} 기준`}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#3a7068"
                  strokeWidth={3}
                  dot={{ r: 3 }}
                  isAnimationActive
                  animationDuration={320}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        ) : (
          <motion.div
            key="chart-empty"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="mt-4 rounded-3xl bg-brand-50 px-4 py-10 text-center text-sm text-ink"
          >
            표시할 추세 데이터가 없습니다
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
