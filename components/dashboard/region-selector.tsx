import { ChevronDown } from "lucide-react";
import type { RegionRisk } from "@/types/risk";

type RegionSelectorProps = {
  provinces: string[];
  selectedProvince: string;
  provinceRegions: RegionRisk[];
  selectedRegionId: string | null;
  onChangeProvince: (province: string) => void;
  onChangeRegion: (regionId: string) => void;
};

export function RegionSelector({
  provinces,
  selectedProvince,
  provinceRegions,
  selectedRegionId,
  onChangeProvince,
  onChangeRegion,
}: RegionSelectorProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
        <label className="relative flex min-h-12 items-center rounded-full border border-brand-100 bg-white px-4 shadow-sm">
          <span className="mr-3 shrink-0 whitespace-nowrap text-sm font-medium text-ink">
            시도
          </span>
          <select
            value={selectedProvince}
            onChange={(event) => onChangeProvince(event.target.value)}
            className="min-w-0 flex-1 appearance-none bg-transparent pr-8 text-sm font-semibold text-brand-900 outline-none"
            aria-label="시도 선택"
          >
            {provinces.map((province) => (
              <option key={province} value={province}>
                {province}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 h-4 w-4 text-ink" />
        </label>

        <label className="relative flex min-h-12 items-center rounded-full border border-brand-100 bg-white px-4 shadow-sm">
          <span className="mr-3 shrink-0 whitespace-nowrap text-sm font-medium text-ink">
            시군구
          </span>
          <select
            value={selectedRegionId ?? ""}
            onChange={(event) => onChangeRegion(event.target.value)}
            disabled={selectedProvince === "전체" || provinceRegions.length === 0}
            className="min-w-0 flex-1 appearance-none bg-transparent pr-8 text-sm font-semibold text-brand-900 outline-none disabled:cursor-not-allowed disabled:text-ink/60"
            aria-label="시군구 선택"
          >
            {selectedProvince === "전체" ? (
              <option value="">먼저 시/도를 선택해 주세요</option>
            ) : (
              provinceRegions.map((region) => (
                <option key={region.id} value={region.id}>
                  {region.city}
                </option>
              ))
            )}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 h-4 w-4 text-ink" />
        </label>
    </div>
  );
}
