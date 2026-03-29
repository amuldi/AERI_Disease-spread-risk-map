import { regionInputs } from "@/data/mock-risk-data";
import type { RegionInput, RegionRisk, RiskLevel, RiskTone } from "@/types/risk";

const levelMap: Array<{ max: number; level: RiskLevel; tone: RiskTone }> = [
  { max: 34, level: "낮음", tone: "safe" },
  { max: 54, level: "보통", tone: "caution" },
  { max: 74, level: "높음", tone: "high" },
  { max: 100, level: "매우 높음", tone: "severe" },
];

const toLevel = (score: number) => levelMap.find((item) => score <= item.max) ?? levelMap[3];

const average = (values: number[]) =>
  values.length === 0 ? 0 : Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);

const normalizeDensity = (populationDensity: number) =>
  Math.min(100, Math.round((populationDensity / 16000) * 100));

const makeCauses = (input: RegionInput, score: number, dustAverage: number) => {
  const causes = [];
  const recent = input.dailyMetrics.slice(-7);
  const infectionAvg = average(recent.map((item) => item.infectionTrend));
  const mobilityAvg = average(recent.map((item) => item.mobility));
  const weatherAvg = average(recent.map((item) => item.weatherRisk));

  if (infectionAvg >= 60) causes.push("최근 7일 감염 추세가 높습니다.");
  if (mobilityAvg >= 65) causes.push("유동 인구가 많아 접촉 위험이 큽니다.");
  if (weatherAvg >= 55) causes.push("기온·습도 조건이 호흡기 위험을 키우고 있습니다.");
  if (dustAverage >= 60) causes.push("미세먼지 수치가 높아 건강 부담이 커졌습니다.");
  if (score < 35) causes.push("전반적인 확산 지표가 안정적으로 유지되고 있습니다.");

  return causes.slice(0, 3);
};

const makeActions = (input: RegionInput, level: RiskLevel) => {
  const common = {
    낮음: ["평소 위생 수칙을 지켜 주세요."],
    보통: ["사람이 많은 실내에서는 환기를 자주 해 주세요."],
    높음: ["밀집 공간 체류 시간을 줄여 주세요."],
    "매우 높음": ["민감군은 장시간 외출을 피하는 편이 좋습니다."],
  }[level];

  return [...input.baseActions, ...common].slice(0, 4);
};

export const calculateRegionRisk = (input: RegionInput): RegionRisk => {
  const last30Days = input.dailyMetrics.map((item) =>
    Math.round(
      item.infectionTrend * 0.42 +
        normalizeDensity(input.populationDensity) * 0.18 +
        item.weatherRisk * 0.16 +
        item.mobility * 0.14 +
        item.fineDustRisk * 0.1,
    ),
  );

  const last7Days = last30Days.slice(-7);
  const riskScore = average(last7Days);
  const sevenDayTrend = last7Days[last7Days.length - 1] - last7Days[0];
  const thirtyDayTrend = last30Days[last30Days.length - 1] - last30Days[0];
  const dustAverage = average(input.dailyMetrics.slice(-7).map((item) => item.fineDustRisk));
  const { level, tone } = toLevel(riskScore);

  return {
    id: input.id,
    province: input.province,
    city: input.city,
    latitude: input.latitude,
    longitude: input.longitude,
    riskScore,
    riskLevel: level,
    riskTone: tone,
    diseaseType: input.diseaseType,
    sevenDayTrend,
    thirtyDayTrend,
    last7Days,
    last30Days,
    recommendedActions: makeActions(input, level),
    causes: makeCauses(input, riskScore, dustAverage),
    updatedAt: input.updatedAt,
    breakdown: {
      trend: average(input.dailyMetrics.slice(-7).map((item) => item.infectionTrend)),
      density: normalizeDensity(input.populationDensity),
      weather: average(input.dailyMetrics.slice(-7).map((item) => item.weatherRisk)),
      mobility: average(input.dailyMetrics.slice(-7).map((item) => item.mobility)),
      dust: dustAverage,
    },
  };
};

export const buildRiskDataset = () => {
  const regions = regionInputs.map(calculateRegionRisk);
  const provinces = Array.from(new Set(regions.map((region) => region.province)));

  return {
    generatedAt: "2026-03-28 08:30",
    provinces,
    regions,
  };
};
