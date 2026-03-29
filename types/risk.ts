export type RiskLevel = "낮음" | "보통" | "높음" | "매우 높음";

export type RiskTone = "safe" | "caution" | "high" | "severe";

export type DiseaseType = "독감" | "호흡기" | "알레르기" | "미세먼지";

export type DailyMetric = {
  date: string;
  infectionTrend: number;
  mobility: number;
  weatherRisk: number;
  fineDustRisk: number;
};

export type RegionInput = {
  id: string;
  province: string;
  city: string;
  latitude: number;
  longitude: number;
  populationDensity: number;
  diseaseType: DiseaseType;
  updatedAt: string;
  baseActions: string[];
  dailyMetrics: DailyMetric[];
};

export type RiskBreakdown = {
  trend: number;
  density: number;
  weather: number;
  mobility: number;
  dust: number;
};

export type RegionRisk = {
  id: string;
  province: string;
  city: string;
  latitude: number;
  longitude: number;
  riskScore: number;
  riskLevel: RiskLevel;
  riskTone: RiskTone;
  diseaseType: DiseaseType;
  sevenDayTrend: number;
  thirtyDayTrend: number;
  last7Days: number[];
  last30Days: number[];
  recommendedActions: string[];
  causes: string[];
  updatedAt: string;
  breakdown: RiskBreakdown;
};

export type RiskApiResponse = {
  generatedAt: string;
  provinces: string[];
  regions: RegionRisk[];
};

export type SearchResult = {
  id: string;
  province: string;
  city: string;
  riskLevel: RiskLevel;
};
