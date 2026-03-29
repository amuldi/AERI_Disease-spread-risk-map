"use client";

import { create } from "zustand";
import type { RegionRisk } from "@/types/risk";

type LoadStatus = "idle" | "loading" | "success" | "error";
type LocationStatus = "idle" | "locating" | "granted" | "denied" | "error";
type TrendRange = 7 | 30;

type RiskStore = {
  regions: RegionRisk[];
  provinces: string[];
  selectedProvince: string;
  selectedRegionId: string | null;
  query: string;
  loadStatus: LoadStatus;
  locationStatus: LocationStatus;
  errorMessage: string;
  trendRange: TrendRange;
  setData: (regions: RegionRisk[], provinces: string[]) => void;
  setLoadStatus: (status: LoadStatus) => void;
  setErrorMessage: (message: string) => void;
  setSelectedProvince: (province: string) => void;
  setSelectedRegionId: (regionId: string) => void;
  setQuery: (query: string) => void;
  setTrendRange: (range: TrendRange) => void;
  setLocationStatus: (status: LocationStatus) => void;
};

export const useRiskStore = create<RiskStore>((set) => ({
  regions: [],
  provinces: [],
  selectedProvince: "전체",
  selectedRegionId: null,
  query: "",
  loadStatus: "idle",
  locationStatus: "idle",
  errorMessage: "",
  trendRange: 7,
  setData: (regions, provinces) =>
    set({
      regions,
      provinces: ["전체", ...provinces],
      selectedRegionId: regions[0]?.id ?? null,
      loadStatus: "success",
      errorMessage: "",
    }),
  setLoadStatus: (loadStatus) => set({ loadStatus }),
  setErrorMessage: (errorMessage) => set({ errorMessage }),
  setSelectedProvince: (selectedProvince) => set({ selectedProvince }),
  setSelectedRegionId: (selectedRegionId) => set({ selectedRegionId }),
  setQuery: (query) => set({ query }),
  setTrendRange: (trendRange) => set({ trendRange }),
  setLocationStatus: (locationStatus) => set({ locationStatus }),
}));
