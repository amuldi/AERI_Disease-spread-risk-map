import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const riskToneClass = {
  safe: "bg-[#edf6f0] text-[#2f6d49]",
  caution: "bg-[#f8f0df] text-[#8e6828]",
  high: "bg-[#f8e7e2] text-[#995247]",
  severe: "bg-[#f3dfdc] text-[#7f3d38]",
};

export const riskMarkerColor = {
  safe: "#8abf9d",
  caution: "#d7b36f",
  high: "#cc8374",
  severe: "#a95f5a",
};

export const formatKoreanDateTime = (value: string) => {
  const date = new Date(value.replace(" ", "T"));

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
};
