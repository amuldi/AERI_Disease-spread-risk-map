"use client";

import dynamic from "next/dynamic";

export const RiskMap = dynamic(
  () => import("./risk-map-client").then((module) => module.RiskMapClient),
  { ssr: false },
);
