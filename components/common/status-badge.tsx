import { cn, riskToneClass } from "@/lib/utils";
import type { RiskTone } from "@/types/risk";

export function StatusBadge({
  tone,
  children,
  className,
}: {
  tone: RiskTone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold",
        riskToneClass[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
