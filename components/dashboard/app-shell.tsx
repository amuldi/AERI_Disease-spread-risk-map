"use client";

import { useEffect, useMemo, useState } from "react";
import { LocateFixed, RotateCcw } from "lucide-react";
import { RiskMap } from "@/components/map/risk-map";
import { RegionSelector } from "@/components/dashboard/region-selector";
import { SearchAutocomplete } from "@/components/dashboard/search-autocomplete";
import { GuidanceBanner } from "@/components/dashboard/guidance-banner";
import { RiskSummaryCards } from "@/components/dashboard/risk-summary-cards";
import { TrendChart } from "@/components/dashboard/trend-chart";
import { RegionDetailPanel } from "@/components/dashboard/region-detail-panel";
import { StatusPanels } from "@/components/dashboard/status-panels";
import { UpdateStatus } from "@/components/dashboard/update-status";
import { LoadingBlock } from "@/components/common/loading-block";
import { findNearestRegion } from "@/lib/risk/geo";
import { useRiskStore } from "@/store/use-risk-store";
import type { RiskApiResponse, SearchResult } from "@/types/risk";

export function AppShell() {
  const {
    regions,
    provinces,
    selectedProvince,
    selectedRegionId,
    query,
    loadStatus,
    locationStatus,
    errorMessage,
    trendRange,
    setData,
    setLoadStatus,
    setErrorMessage,
    setSelectedProvince,
    setSelectedRegionId,
    setQuery,
    setTrendRange,
    setLocationStatus,
  } = useRiskStore();
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [generatedAt, setGeneratedAt] = useState("");

  const filteredRegions = useMemo(
    () =>
      selectedProvince === "전체"
        ? regions
        : regions.filter((region) => region.province === selectedProvince),
    [regions, selectedProvince],
  );
  const provinceRegions = useMemo(
    () =>
      selectedProvince === "전체"
        ? []
        : regions.filter((region) => region.province === selectedProvince),
    [regions, selectedProvince],
  );

  const selectedRegion =
    filteredRegions.find((region) => region.id === selectedRegionId) ??
    regions.find((region) => region.id === selectedRegionId) ??
    filteredRegions[0] ??
    regions[0];

  const chartData = trendRange === 7 ? selectedRegion?.last7Days ?? [] : selectedRegion?.last30Days ?? [];

  const fetchData = async () => {
    setLoadStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/risk-data");
      if (!response.ok) throw new Error("서버 응답이 올바르지 않습니다.");
      const data: RiskApiResponse = await response.json();
      setData(data.regions, data.provinces);
      setGeneratedAt(data.generatedAt);
    } catch (error) {
      setLoadStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "알 수 없는 오류");
    }
  };

  useEffect(() => {
    void fetchData();
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    const timeout = window.setTimeout(async () => {
      const response = await fetch(`/api/search?query=${encodeURIComponent(query)}`);
      const data = await response.json();
      setSearchResults(data.results);
    }, 180);

    return () => window.clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    if (!selectedRegion && filteredRegions[0]) {
      setSelectedRegionId(filteredRegions[0].id);
    }
  }, [filteredRegions, selectedRegion, setSelectedRegionId]);

  const handleSelectProvince = (province: string) => {
    setSelectedProvince(province);
    const firstRegion =
      province === "전체"
        ? regions[0]
        : regions.find((region) => region.province === province);
    if (firstRegion) setSelectedRegionId(firstRegion.id);
  };

  const handleSearch = () => {
    if (!query.trim()) {
      setErrorMessage("검색어를 입력해 주세요.");
      return;
    }

    const exact = regions.find((region) =>
      `${region.province} ${region.city}`.includes(query.trim()),
    );

    if (!exact) {
      setErrorMessage("검색 결과가 없습니다.");
      return;
    }

    setSelectedProvince(exact.province);
    setSelectedRegionId(exact.id);
    setQuery("");
    setSearchResults([]);
    setErrorMessage("");
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus("error");
      return;
    }

    setLocationStatus("locating");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const nearest = findNearestRegion(
          position.coords.latitude,
          position.coords.longitude,
          regions,
        );
        setSelectedProvince(nearest.province);
        setSelectedRegionId(nearest.id);
        setLocationStatus("granted");
      },
      () => {
        setLocationStatus("denied");
      },
      { enableHighAccuracy: true, timeout: 8000 },
    );
  };

  const handleSelectSearchResult = (id: string) => {
    const region = regions.find((item) => item.id === id);
    if (!region) return;
    setSelectedProvince(region.province);
    setSelectedRegionId(region.id);
    setQuery("");
    setSearchResults([]);
    setErrorMessage("");
  };

  const handleReset = () => {
    setSelectedProvince("전체");
    setSelectedRegionId(regions[0]?.id ?? "");
    setQuery("");
    setSearchResults([]);
    setTrendRange(7);
    setErrorMessage("");
  };

  const handleSelectRegion = (regionId: string) => {
    setSelectedRegionId(regionId);
    setErrorMessage("");
  };

  const handleShare = async () => {
    if (!selectedRegion) return;
    const text = `${selectedRegion.province} ${selectedRegion.city} 위험도 ${selectedRegion.riskLevel}, ${selectedRegion.riskScore}점`;
    if (navigator.share) {
      await navigator.share({ title: "AERI 지역 위험도", text });
      return;
    }
    await navigator.clipboard.writeText(text);
  };

  const handleDownload = () => {
    if (!selectedRegion) return;
    const blob = new Blob([JSON.stringify(selectedRegion, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${selectedRegion.id}-risk.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-hero">
      <header className="border-b border-white/70 bg-white/80 backdrop-blur-xl">
        <div className="page-shell flex flex-wrap items-center justify-between gap-4 py-5">
          <div>
            <p className="text-sm font-semibold tracking-[0.22em] text-brand-900">AERI</p>
            <h1 className="mt-2 text-3xl font-semibold text-brand-900 sm:text-4xl">
              질병 확산 위험도 지도
            </h1>
            <p className="mt-2 text-base text-ink">
              지역 선택과 현재 위치를 바탕으로 위험 지역을 빠르게 확인해 보세요.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleUseCurrentLocation}
              className="pressable flex min-h-12 items-center gap-2 rounded-full bg-brand-900 px-5 text-sm font-semibold text-white hover:bg-brand-800"
            >
              <LocateFixed className="h-4 w-4" />
              현재 위치로 보기
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="pressable flex min-h-12 items-center gap-2 rounded-full bg-brand-50 px-5 text-sm font-semibold text-brand-900 hover:bg-brand-100"
            >
              <RotateCcw className="h-4 w-4" />
              조건 초기화
            </button>
          </div>
        </div>
      </header>

      <main className="page-shell py-8">
        <StatusPanels
          loadStatus={loadStatus}
          errorMessage={errorMessage}
          locationStatus={locationStatus}
          onRetry={fetchData}
        />

        {selectedRegion && generatedAt ? (
          <div className="mt-6">
            <UpdateStatus
              generatedAt={generatedAt}
              regionUpdatedAt={selectedRegion.updatedAt}
              isRefreshing={loadStatus === "loading"}
            />
          </div>
        ) : null}

        <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <section className="space-y-6">
            {selectedRegion ? (
              <GuidanceBanner region={selectedRegion} />
            ) : (
              <LoadingBlock text="선택할 지역 정보를 준비하는 중입니다." />
            )}

            <div className="card-surface p-5">
              <div className="flex flex-col gap-3 lg:flex-row">
                <RegionSelector
                  provinces={provinces}
                  selectedProvince={selectedProvince}
                  provinceRegions={provinceRegions}
                  selectedRegionId={selectedProvince === "전체" ? "" : selectedRegion?.id ?? ""}
                  onChangeProvince={handleSelectProvince}
                  onChangeRegion={handleSelectRegion}
                />
                <SearchAutocomplete
                  query={query}
                  onQueryChange={setQuery}
                  onSearch={handleSearch}
                  results={searchResults}
                  onSelectResult={handleSelectSearchResult}
                />
              </div>
            </div>

            {loadStatus === "loading" ? (
              <LoadingBlock text="지도를 준비하는 중입니다." />
            ) : (
              <div className="card-surface p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-ink">위험 지역 지도</p>
                    <h2 className="mt-1 text-xl font-semibold text-brand-900">
                      마커를 눌러 지역 상세 정보를 확인하세요
                    </h2>
                  </div>
                  <p className="text-sm text-ink">
                    지도 확대/축소와 마커 선택이 모두 가능합니다.
                  </p>
                </div>
                <RiskMap
                  regions={filteredRegions.length > 0 ? filteredRegions : regions}
                  selectedRegionId={selectedRegion?.id ?? null}
                  onSelectRegion={setSelectedRegionId}
                />
              </div>
            )}

            {selectedRegion ? (
              <>
                <RiskSummaryCards region={selectedRegion} />
                <TrendChart
                  data={chartData}
                  range={trendRange}
                  onChangeRange={setTrendRange}
                  hasData={chartData.length > 0}
                />
              </>
            ) : (
              <LoadingBlock text="표시할 지역 데이터가 없습니다." />
            )}
          </section>

          <section className="space-y-6">
            {selectedRegion ? (
              <RegionDetailPanel
                region={selectedRegion}
                onShare={handleShare}
                onDownload={handleDownload}
              />
            ) : (
              <LoadingBlock text="오른쪽 패널에 표시할 지역을 먼저 선택해 주세요." />
            )}

            <div className="card-surface p-5">
              <h3 className="text-xl font-semibold text-brand-900">위험도 계산 기준</h3>
              <ul className="mt-4 space-y-2 text-sm text-brand-900">
                <li>• 최근 확진 추세 42%</li>
                <li>• 인구 밀도 18%</li>
                <li>• 날씨 위험 16%</li>
                <li>• 이동량 14%</li>
                <li>• 미세먼지 10%</li>
              </ul>
            </div>

            <div className="card-surface p-5">
              <h3 className="text-xl font-semibold text-brand-900">이용 안내</h3>
              <ul className="mt-4 space-y-2 text-sm text-brand-900">
                <li>• 시도를 먼저 고른 뒤 시군구를 선택하면 더 정확한 지역 정보를 볼 수 있습니다.</li>
                <li>• 지도 마커를 눌러도 같은 지역 상세 정보가 바로 열립니다.</li>
                <li>• 검색창에서는 시도명과 시군구명을 함께 입력해도 찾을 수 있습니다.</li>
              </ul>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
