import type { RegionRisk } from "@/types/risk";

export const getDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
) => {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const earthRadius = 6371;
  const latDistance = toRad(lat2 - lat1);
  const lonDistance = toRad(lon2 - lon1);

  const a =
    Math.sin(latDistance / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(lonDistance / 2) ** 2;

  return earthRadius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

export const findNearestRegion = (
  latitude: number,
  longitude: number,
  regions: RegionRisk[],
) =>
  regions.reduce((closest, region) => {
    const distance = getDistance(latitude, longitude, region.latitude, region.longitude);
    return distance < closest.distance ? { region, distance } : closest;
  }, { region: regions[0], distance: Number.POSITIVE_INFINITY }).region;
