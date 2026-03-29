"use client";

import { useEffect } from "react";
import { CircleMarker, MapContainer, TileLayer, useMap } from "react-leaflet";
import type { RegionRisk } from "@/types/risk";
import { riskMarkerColor } from "@/lib/utils";

function MoveMap({
  latitude,
  longitude,
}: {
  latitude: number;
  longitude: number;
}) {
  const map = useMap();

  useEffect(() => {
    map.flyTo([latitude, longitude], map.getZoom(), {
      animate: true,
      duration: 0.75,
    });
  }, [latitude, longitude, map]);

  return null;
}

export function RiskMapClient({
  regions,
  selectedRegionId,
  onSelectRegion,
}: {
  regions: RegionRisk[];
  selectedRegionId: string | null;
  onSelectRegion: (regionId: string) => void;
}) {
  const selectedRegion = regions.find((region) => region.id === selectedRegionId) ?? regions[0];

  return (
    <div className="h-[320px] overflow-hidden rounded-[24px] border border-brand-100 sm:h-[420px]">
      <MapContainer
        center={[selectedRegion.latitude, selectedRegion.longitude]}
        zoom={7}
        scrollWheelZoom
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MoveMap latitude={selectedRegion.latitude} longitude={selectedRegion.longitude} />
        {regions.map((region) => (
          <CircleMarker
            key={region.id}
            center={[region.latitude, region.longitude]}
            pathOptions={{
              color: riskMarkerColor[region.riskTone],
              fillColor: riskMarkerColor[region.riskTone],
              fillOpacity: selectedRegionId === region.id ? 0.95 : 0.72,
            }}
            radius={selectedRegionId === region.id ? 14 : 10}
            eventHandlers={{ click: () => onSelectRegion(region.id) }}
          />
        ))}
      </MapContainer>
    </div>
  );
}
