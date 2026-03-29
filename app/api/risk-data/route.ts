import { NextResponse } from "next/server";
import { buildRiskDataset } from "@/lib/risk/calculate-risk";

export async function GET() {
  const dataset = buildRiskDataset();
  return NextResponse.json(dataset);
}
