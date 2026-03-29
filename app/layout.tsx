import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AERI | 질병 확산 위험도 지도",
  description:
    "지역 선택과 현재 위치를 기반으로 질병 확산 위험도를 확인하는 한국어 지도 서비스",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
