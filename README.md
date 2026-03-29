# AERI

지역 선택과 현재 위치를 바탕으로 질병 확산 위험도를 확인할 수 있는 한국어 기반 지도 웹 서비스입니다.

AERI는 단순한 UI 시안이 아니라, 실제로 동작하는 웹앱 구조를 기준으로 구현되었습니다.  
사용자는 시·도 선택, 지역 검색, 지도 마커 클릭, 현재 위치 확인을 통해 위험 지역을 탐색할 수 있고, 선택한 지역의 위험도·원인·권장 행동·최근 추세 차트를 함께 확인할 수 있습니다.

## 핵심 목표

- 지역 기반 질병 확산 위험도 확인
- 지도 중심의 빠른 상황 파악
- 세부 원인과 행동 권장사항 제공
- 한국 사용자에게 익숙한 자연스러운 한글 UI
- 모바일·태블릿·데스크톱 모두 대응

## 기술 스택

- `Next.js 15`
- `TypeScript`
- `Tailwind CSS`
- `Zustand`
- `Leaflet` + `react-leaflet`
- `Recharts`
- `Next.js Route Handler` 기반 mock API

## 주요 기능

### 1. 지역 선택

- 시·도 드롭다운 선택 가능
- 선택 시 해당 지역의 첫 행정구역으로 자동 이동
- 지도 중심과 위험도 카드가 즉시 갱신

### 2. 지도 상호작용

- 지도 확대/축소 가능
- 위험도 단계별 색상이 다른 원형 마커 표시
- 마커 클릭 시 선택 지역 변경
- 선택 지역에 따라 상세 패널, 카드, 차트 동시 갱신

### 3. 위험도 계산

다음 가중치를 사용해 mock 데이터에서 실제 위험도 점수를 계산합니다.

- 최근 감염 추세: `42%`
- 인구 밀도: `18%`
- 날씨 위험: `16%`
- 이동량: `14%`
- 미세먼지: `10%`

계산 결과는 아래 네 단계로 표시됩니다.

- `낮음`
- `보통`
- `높음`
- `매우 높음`

### 4. 검색 및 자동완성

- 지역명 검색 가능
- 자동완성 결과 제공
- 검색 결과 선택 시 해당 지역으로 즉시 이동

### 5. 대시보드

- 현재 선택 지역 위험도
- 최근 7일 변화
- 주의 질환 유형
- 업데이트 시각
- 권장 행동 배너
- 지역 상세 원인 및 행동 가이드

### 6. 추세 차트

- 최근 `7일` / `30일` 전환 가능
- 지역 변경 시 차트도 함께 갱신
- 데이터가 없는 경우 빈 상태 문구 표시

### 7. 상태 처리

다음 상황을 실제 UI에서 처리합니다.

- 데이터 로딩 중
- 검색 결과 없음
- 데이터 없음
- API 실패
- 위치 권한 거부
- 위치 정보 확인 실패

## 프로젝트 구조

```text
.
├── app
│   ├── api
│   │   ├── risk-data
│   │   │   └── route.ts
│   │   └── search
│   │       └── route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components
│   ├── common
│   │   ├── loading-block.tsx
│   │   └── status-badge.tsx
│   ├── dashboard
│   │   ├── app-shell.tsx
│   │   ├── guidance-banner.tsx
│   │   ├── region-detail-panel.tsx
│   │   ├── region-selector.tsx
│   │   ├── risk-summary-cards.tsx
│   │   ├── search-autocomplete.tsx
│   │   ├── status-panels.tsx
│   │   └── trend-chart.tsx
│   └── map
│       ├── risk-map-client.tsx
│       └── risk-map.tsx
├── data
│   └── mock-risk-data.ts
├── lib
│   ├── risk
│   │   ├── calculate-risk.ts
│   │   └── geo.ts
│   └── utils.ts
├── store
│   └── use-risk-store.ts
├── types
│   └── risk.ts
├── next.config.ts
├── next-env.d.ts
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── tsconfig.json
```

## 실행 방법

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 기본 개발 주소를 열면 됩니다.

- 보통 `http://localhost:3000`

### 3. 프로덕션 빌드

```bash
npm run build
```

### 4. 프로덕션 서버 실행

```bash
npm run start
```

## 데이터 구조

`data/mock-risk-data.ts`에는 계산 가능한 원본 입력 데이터가 들어 있습니다.

예시 구조:

```ts
{
  id: "seoul-jongno",
  province: "서울특별시",
  city: "종로구",
  latitude: 37.5735,
  longitude: 126.979,
  populationDensity: 15600,
  diseaseType: "호흡기",
  updatedAt: "2026-03-28 08:30",
  baseActions: ["마스크 착용", "실내 환기", "외출 후 손 씻기"],
  dailyMetrics: [
    {
      date: "2026-03-01",
      infectionTrend: 48,
      mobility: 72,
      weatherRisk: 56,
      fineDustRisk: 60
    }
  ]
}
```

이 원본 데이터는 `lib/risk/calculate-risk.ts`에서 최종 서비스용 위험도 데이터로 변환됩니다.

## 핵심 로직

### 위험도 계산

`lib/risk/calculate-risk.ts`

- 최근 30일 입력값으로 일별 위험도를 계산
- 최근 7일 평균을 최종 현재 위험도 점수로 사용
- 7일/30일 변화량 계산
- 위험 수준에 따라 원인 문구와 행동 권장사항 자동 생성

### 위치 기반 지역 선택

`lib/risk/geo.ts`

- 브라우저 위치 좌표를 받아
- 모든 지역과의 거리를 계산한 뒤
- 가장 가까운 mock 지역을 선택

### 상태 관리

`store/use-risk-store.ts`

- API 로딩 상태
- 현재 선택 시·도
- 현재 선택 지역
- 검색어
- 차트 범위
- 위치 권한 상태
- 에러 메시지

## API 구조

### `GET /api/risk-data`

- 모든 지역의 계산된 위험도 데이터 반환
- 실제 백엔드 API로 교체 가능한 형태

### `GET /api/search?query=...`

- 지역명 검색 결과 반환
- 자동완성 UI에서 사용

## 접근성 / UX 고려 사항

- 한글 줄바꿈이 어색하지 않도록 전역 스타일 조정
- 버튼, 입력창, 드롭다운에 명확한 포커스 스타일 제공
- 지도와 차트가 모바일에서도 무너지지 않도록 반응형 레이아웃 적용
- 색상만으로 상태를 구분하지 않도록 텍스트 배지 병행
- 검색 결과 없음 / 로딩 / 위치 권한 거부 / API 실패 상태를 분리 처리

## 실제 API 연동 포인트

이 프로젝트는 mock API 기반이지만, 실제 서비스로 전환하기 쉽도록 구성했습니다.

교체 대상:

- `app/api/risk-data/route.ts`
  - 실제 백엔드 또는 외부 데이터 소스 연동
- `app/api/search/route.ts`
  - DB 검색 또는 전문 검색 엔진 연동
- `data/mock-risk-data.ts`
  - 정적 mock 제거 후 서버 데이터 사용
- `lib/risk/calculate-risk.ts`
  - 프론트 계산 유지 또는 서버 계산 결과 수신 방식으로 변경 가능

## 현재 상태

- Next.js 기반 구조 전환 완료
- TypeScript 적용 완료
- Leaflet 지도 상호작용 구현 완료
- mock API 및 검색 API 구현 완료
- 위험도 계산 함수 구현 완료
- `npm run build` 통과

## 향후 확장 아이디어

- 실제 행정구역 GeoJSON 기반 위험도 영역 표시
- 권역별 히트맵 레이어
- 사용자 즐겨찾기 지역 저장
- 푸시 알림 또는 카카오 공유 연동
- 공공데이터포털 / 기상청 / 질병청 데이터 연결
- 관리자용 지역 비교 분석 화면 추가
