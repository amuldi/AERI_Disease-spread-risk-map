import { NextRequest, NextResponse } from "next/server";
import { buildRiskDataset } from "@/lib/risk/calculate-risk";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("query")?.trim() ?? "";
  const dataset = buildRiskDataset();

  const results = dataset.regions
    .filter((region) => `${region.province} ${region.city}`.includes(query))
    .map((region) => ({
      id: region.id,
      province: region.province,
      city: region.city,
      riskLevel: region.riskLevel,
    }))
    .slice(0, 8);

  return NextResponse.json({ results });
}
