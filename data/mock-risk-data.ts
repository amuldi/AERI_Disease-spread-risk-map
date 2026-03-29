import type { DiseaseType, RegionInput } from "@/types/risk";

type ProfileKey =
  | "denseRespiratory"
  | "coastalDust"
  | "schoolFlu"
  | "allergySeasonal"
  | "stableClean";

type RegionSeed = {
  id: string;
  province: string;
  city: string;
  latitude: number;
  longitude: number;
  populationDensity: number;
  diseaseType: DiseaseType;
  profile: ProfileKey;
};

const scoreProfiles: Record<
  ProfileKey,
  {
    scores: number[];
    mobility: number;
    weather: number;
    dust: number;
    actions: string[];
  }
> = {
  denseRespiratory: {
    scores: [48, 50, 52, 54, 56, 57, 58, 60, 62, 63, 64, 65, 66, 67, 68, 67, 66, 65, 66, 67, 68, 69, 70, 71, 72, 73, 72, 71, 72, 73],
    mobility: 74,
    weather: 58,
    dust: 61,
    actions: ["마스크 착용", "실내 환기", "외출 후 손 씻기"],
  },
  coastalDust: {
    scores: [44, 45, 46, 48, 49, 50, 52, 54, 56, 58, 60, 62, 64, 66, 67, 69, 70, 72, 74, 75, 76, 77, 78, 79, 80, 81, 80, 79, 78, 79],
    mobility: 67,
    weather: 59,
    dust: 83,
    actions: ["KF 계열 마스크 권장", "장시간 실외 활동 자제", "민감군 외출 시간 단축"],
  },
  schoolFlu: {
    scores: [30, 31, 33, 34, 35, 37, 39, 41, 43, 45, 47, 49, 50, 52, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 64, 63, 62, 63],
    mobility: 57,
    weather: 51,
    dust: 39,
    actions: ["기침 예절", "손 씻기", "밀집 공간 체류 줄이기"],
  },
  allergySeasonal: {
    scores: [24, 26, 28, 29, 31, 33, 35, 34, 33, 32, 31, 30, 29, 30, 32, 34, 36, 37, 38, 39, 40, 39, 38, 37, 36, 35, 34, 33, 34, 35],
    mobility: 48,
    weather: 44,
    dust: 30,
    actions: ["눈·코 점막 보호", "외출 후 세안", "실내 공기 관리"],
  },
  stableClean: {
    scores: [19, 20, 21, 22, 23, 24, 24, 23, 22, 21, 20, 19, 18, 19, 20, 21, 22, 23, 24, 24, 23, 22, 21, 20, 19, 20, 21, 22, 23, 24],
    mobility: 33,
    weather: 29,
    dust: 18,
    actions: ["기본 위생 유지", "가벼운 야외 활동 가능", "실내 공기 질만 수시 확인"],
  },
};

const makeDailyMetrics = (
  scores: number[],
  seed: { mobility: number; weather: number; dust: number },
  variance: number,
) =>
  scores.map((score, index) => ({
    date: `2026-03-${String(index + 1).padStart(2, "0")}`,
    infectionTrend: Math.max(10, Math.min(95, score + ((index + variance) % 4) * 2 - 3)),
    mobility: Math.max(20, Math.min(90, seed.mobility + ((index + variance) % 5) * 2 - 4)),
    weatherRisk: Math.max(10, Math.min(90, seed.weather + ((index + variance) % 3) * 3 - 2)),
    fineDustRisk: Math.max(10, Math.min(95, seed.dust + ((index + variance) % 6) * 2 - 5)),
  }));

const regionSeeds: RegionSeed[] = [
  { id: "seoul-jongno", province: "서울특별시", city: "종로구", latitude: 37.5735, longitude: 126.979, populationDensity: 15600, diseaseType: "호흡기", profile: "denseRespiratory" },
  { id: "seoul-gangnam", province: "서울특별시", city: "강남구", latitude: 37.5172, longitude: 127.0473, populationDensity: 14700, diseaseType: "호흡기", profile: "denseRespiratory" },
  { id: "seoul-songpa", province: "서울특별시", city: "송파구", latitude: 37.5145, longitude: 127.1059, populationDensity: 13800, diseaseType: "독감", profile: "schoolFlu" },
  { id: "seoul-mapo", province: "서울특별시", city: "마포구", latitude: 37.5663, longitude: 126.9019, populationDensity: 10900, diseaseType: "호흡기", profile: "denseRespiratory" },
  { id: "seoul-nowon", province: "서울특별시", city: "노원구", latitude: 37.6542, longitude: 127.0568, populationDensity: 12300, diseaseType: "독감", profile: "schoolFlu" },

  { id: "busan-haeundae", province: "부산광역시", city: "해운대구", latitude: 35.1631, longitude: 129.1635, populationDensity: 8200, diseaseType: "미세먼지", profile: "coastalDust" },
  { id: "busan-suyeong", province: "부산광역시", city: "수영구", latitude: 35.1455, longitude: 129.1136, populationDensity: 10800, diseaseType: "미세먼지", profile: "coastalDust" },
  { id: "busan-busanjin", province: "부산광역시", city: "부산진구", latitude: 35.1629, longitude: 129.0532, populationDensity: 12900, diseaseType: "호흡기", profile: "denseRespiratory" },
  { id: "busan-gijang", province: "부산광역시", city: "기장군", latitude: 35.2448, longitude: 129.2223, populationDensity: 1100, diseaseType: "미세먼지", profile: "stableClean" },

  { id: "daegu-suseong", province: "대구광역시", city: "수성구", latitude: 35.8584, longitude: 128.6306, populationDensity: 7600, diseaseType: "알레르기", profile: "allergySeasonal" },
  { id: "daegu-jung", province: "대구광역시", city: "중구", latitude: 35.8693, longitude: 128.6062, populationDensity: 14500, diseaseType: "호흡기", profile: "denseRespiratory" },
  { id: "daegu-dalseo", province: "대구광역시", city: "달서구", latitude: 35.8299, longitude: 128.5327, populationDensity: 9400, diseaseType: "독감", profile: "schoolFlu" },

  { id: "incheon-yeonsu", province: "인천광역시", city: "연수구", latitude: 37.4102, longitude: 126.6788, populationDensity: 5300, diseaseType: "알레르기", profile: "allergySeasonal" },
  { id: "incheon-bupyeong", province: "인천광역시", city: "부평구", latitude: 37.507, longitude: 126.7219, populationDensity: 12400, diseaseType: "호흡기", profile: "denseRespiratory" },
  { id: "incheon-namdong", province: "인천광역시", city: "남동구", latitude: 37.4473, longitude: 126.7316, populationDensity: 8600, diseaseType: "독감", profile: "schoolFlu" },
  { id: "incheon-ganghwa", province: "인천광역시", city: "강화군", latitude: 37.746, longitude: 126.4881, populationDensity: 320, diseaseType: "미세먼지", profile: "stableClean" },

  { id: "gwangju-nam", province: "광주광역시", city: "남구", latitude: 35.1324, longitude: 126.9024, populationDensity: 5300, diseaseType: "알레르기", profile: "allergySeasonal" },
  { id: "gwangju-buk", province: "광주광역시", city: "북구", latitude: 35.1741, longitude: 126.9112, populationDensity: 7900, diseaseType: "독감", profile: "schoolFlu" },
  { id: "gwangju-gwangsan", province: "광주광역시", city: "광산구", latitude: 35.1396, longitude: 126.7937, populationDensity: 4100, diseaseType: "호흡기", profile: "denseRespiratory" },

  { id: "daejeon-yuseong", province: "대전광역시", city: "유성구", latitude: 36.3622, longitude: 127.3568, populationDensity: 4100, diseaseType: "독감", profile: "schoolFlu" },
  { id: "daejeon-seo", province: "대전광역시", city: "서구", latitude: 36.3554, longitude: 127.3838, populationDensity: 8400, diseaseType: "호흡기", profile: "denseRespiratory" },
  { id: "daejeon-daedeok", province: "대전광역시", city: "대덕구", latitude: 36.3466, longitude: 127.4158, populationDensity: 3100, diseaseType: "미세먼지", profile: "coastalDust" },

  { id: "ulsan-nam", province: "울산광역시", city: "남구", latitude: 35.5438, longitude: 129.3301, populationDensity: 3100, diseaseType: "미세먼지", profile: "coastalDust" },
  { id: "ulsan-jung", province: "울산광역시", city: "중구", latitude: 35.5695, longitude: 129.3327, populationDensity: 4200, diseaseType: "호흡기", profile: "denseRespiratory" },
  { id: "ulsan-ulju", province: "울산광역시", city: "울주군", latitude: 35.522, longitude: 129.2425, populationDensity: 420, diseaseType: "알레르기", profile: "stableClean" },

  { id: "sejong-jochiwon", province: "세종특별자치시", city: "조치원읍", latitude: 36.6032, longitude: 127.2986, populationDensity: 2200, diseaseType: "독감", profile: "schoolFlu" },
  { id: "sejong-boreum", province: "세종특별자치시", city: "보람동", latitude: 36.48, longitude: 127.2891, populationDensity: 5300, diseaseType: "호흡기", profile: "denseRespiratory" },

  { id: "gyeonggi-suwon", province: "경기도", city: "수원시", latitude: 37.2636, longitude: 127.0286, populationDensity: 9800, diseaseType: "호흡기", profile: "denseRespiratory" },
  { id: "gyeonggi-seongnam", province: "경기도", city: "성남시", latitude: 37.4201, longitude: 127.1262, populationDensity: 7700, diseaseType: "독감", profile: "schoolFlu" },
  { id: "gyeonggi-goyang", province: "경기도", city: "고양시", latitude: 37.6584, longitude: 126.832, populationDensity: 5700, diseaseType: "알레르기", profile: "allergySeasonal" },
  { id: "gyeonggi-yongin", province: "경기도", city: "용인시", latitude: 37.2411, longitude: 127.1776, populationDensity: 4300, diseaseType: "호흡기", profile: "denseRespiratory" },
  { id: "gyeonggi-bucheon", province: "경기도", city: "부천시", latitude: 37.5034, longitude: 126.766, populationDensity: 16000, diseaseType: "호흡기", profile: "denseRespiratory" },
  { id: "gyeonggi-pyeongtaek", province: "경기도", city: "평택시", latitude: 36.9921, longitude: 127.1128, populationDensity: 1800, diseaseType: "미세먼지", profile: "coastalDust" },
  { id: "gyeonggi-gapyeong", province: "경기도", city: "가평군", latitude: 37.8315, longitude: 127.5095, populationDensity: 180, diseaseType: "알레르기", profile: "stableClean" },
  { id: "gyeonggi-yangpyeong", province: "경기도", city: "양평군", latitude: 37.4918, longitude: 127.4875, populationDensity: 210, diseaseType: "알레르기", profile: "stableClean" },
  { id: "gyeonggi-yeoncheon", province: "경기도", city: "연천군", latitude: 38.0965, longitude: 127.075, populationDensity: 95, diseaseType: "독감", profile: "stableClean" },

  { id: "gangwon-sokcho", province: "강원특별자치도", city: "속초시", latitude: 38.207, longitude: 128.5918, populationDensity: 1200, diseaseType: "미세먼지", profile: "stableClean" },
  { id: "gangwon-chuncheon", province: "강원특별자치도", city: "춘천시", latitude: 37.8813, longitude: 127.7298, populationDensity: 730, diseaseType: "독감", profile: "schoolFlu" },
  { id: "gangwon-gangneung", province: "강원특별자치도", city: "강릉시", latitude: 37.7519, longitude: 128.8761, populationDensity: 790, diseaseType: "미세먼지", profile: "stableClean" },
  { id: "gangwon-wonju", province: "강원특별자치도", city: "원주시", latitude: 37.3422, longitude: 127.9202, populationDensity: 980, diseaseType: "호흡기", profile: "denseRespiratory" },
  { id: "gangwon-pyeongchang", province: "강원특별자치도", city: "평창군", latitude: 37.3705, longitude: 128.3902, populationDensity: 74, diseaseType: "알레르기", profile: "stableClean" },
  { id: "gangwon-hoengseong", province: "강원특별자치도", city: "횡성군", latitude: 37.4918, longitude: 127.985, populationDensity: 86, diseaseType: "독감", profile: "schoolFlu" },
  { id: "gangwon-inje", province: "강원특별자치도", city: "인제군", latitude: 38.0697, longitude: 128.17, populationDensity: 34, diseaseType: "미세먼지", profile: "stableClean" },

  { id: "chungbuk-cheongju", province: "충청북도", city: "청주시", latitude: 36.6424, longitude: 127.489, populationDensity: 2100, diseaseType: "호흡기", profile: "denseRespiratory" },
  { id: "chungbuk-chungju", province: "충청북도", city: "충주시", latitude: 36.991, longitude: 127.9259, populationDensity: 530, diseaseType: "독감", profile: "schoolFlu" },
  { id: "chungbuk-jecheon", province: "충청북도", city: "제천시", latitude: 37.1326, longitude: 128.1909, populationDensity: 350, diseaseType: "알레르기", profile: "allergySeasonal" },
  { id: "chungbuk-boeun", province: "충청북도", city: "보은군", latitude: 36.4894, longitude: 127.7294, populationDensity: 110, diseaseType: "미세먼지", profile: "stableClean" },
  { id: "chungbuk-okcheon", province: "충청북도", city: "옥천군", latitude: 36.3064, longitude: 127.5714, populationDensity: 130, diseaseType: "독감", profile: "schoolFlu" },
  { id: "chungbuk-yeongdong", province: "충청북도", city: "영동군", latitude: 36.175, longitude: 127.7763, populationDensity: 120, diseaseType: "알레르기", profile: "stableClean" },
  { id: "chungbuk-danyang", province: "충청북도", city: "단양군", latitude: 36.9845, longitude: 128.3653, populationDensity: 57, diseaseType: "미세먼지", profile: "stableClean" },

  { id: "chungnam-cheonan", province: "충청남도", city: "천안시", latitude: 36.8151, longitude: 127.1139, populationDensity: 2500, diseaseType: "호흡기", profile: "denseRespiratory" },
  { id: "chungnam-asan", province: "충청남도", city: "아산시", latitude: 36.7898, longitude: 127.0019, populationDensity: 1200, diseaseType: "독감", profile: "schoolFlu" },
  { id: "chungnam-seosan", province: "충청남도", city: "서산시", latitude: 36.7845, longitude: 126.4503, populationDensity: 310, diseaseType: "미세먼지", profile: "coastalDust" },
  { id: "chungnam-boryeong", province: "충청남도", city: "보령시", latitude: 36.3335, longitude: 126.6127, populationDensity: 210, diseaseType: "미세먼지", profile: "coastalDust" },
  { id: "chungnam-buyeo", province: "충청남도", city: "부여군", latitude: 36.2757, longitude: 126.9098, populationDensity: 120, diseaseType: "독감", profile: "schoolFlu" },
  { id: "chungnam-yesan", province: "충청남도", city: "예산군", latitude: 36.6801, longitude: 126.8453, populationDensity: 140, diseaseType: "알레르기", profile: "allergySeasonal" },
  { id: "chungnam-taean", province: "충청남도", city: "태안군", latitude: 36.7456, longitude: 126.2981, populationDensity: 96, diseaseType: "미세먼지", profile: "coastalDust" },
  { id: "chungnam-geumsan", province: "충청남도", city: "금산군", latitude: 36.1088, longitude: 127.4882, populationDensity: 92, diseaseType: "알레르기", profile: "stableClean" },

  { id: "jeonbuk-jeonju", province: "전북특별자치도", city: "전주시", latitude: 35.8242, longitude: 127.148, populationDensity: 2900, diseaseType: "호흡기", profile: "denseRespiratory" },
  { id: "jeonbuk-gunsan", province: "전북특별자치도", city: "군산시", latitude: 35.9676, longitude: 126.7369, populationDensity: 520, diseaseType: "미세먼지", profile: "coastalDust" },
  { id: "jeonbuk-iksan", province: "전북특별자치도", city: "익산시", latitude: 35.9483, longitude: 126.9576, populationDensity: 900, diseaseType: "독감", profile: "schoolFlu" },
  { id: "jeonbuk-namwon", province: "전북특별자치도", city: "남원시", latitude: 35.4164, longitude: 127.3904, populationDensity: 180, diseaseType: "알레르기", profile: "stableClean" },
  { id: "jeonbuk-muju", province: "전북특별자치도", city: "무주군", latitude: 36.0071, longitude: 127.6611, populationDensity: 41, diseaseType: "미세먼지", profile: "stableClean" },
  { id: "jeonbuk-jinan", province: "전북특별자치도", city: "진안군", latitude: 35.7914, longitude: 127.4248, populationDensity: 57, diseaseType: "알레르기", profile: "stableClean" },
  { id: "jeonbuk-gochang", province: "전북특별자치도", city: "고창군", latitude: 35.4358, longitude: 126.7019, populationDensity: 90, diseaseType: "독감", profile: "schoolFlu" },

  { id: "jeonnam-mokpo", province: "전라남도", city: "목포시", latitude: 34.8118, longitude: 126.3922, populationDensity: 4200, diseaseType: "미세먼지", profile: "coastalDust" },
  { id: "jeonnam-yeosu", province: "전라남도", city: "여수시", latitude: 34.7604, longitude: 127.6622, populationDensity: 610, diseaseType: "미세먼지", profile: "coastalDust" },
  { id: "jeonnam-suncheon", province: "전라남도", city: "순천시", latitude: 34.9506, longitude: 127.4872, populationDensity: 580, diseaseType: "알레르기", profile: "allergySeasonal" },
  { id: "jeonnam-naju", province: "전라남도", city: "나주시", latitude: 35.0161, longitude: 126.71, populationDensity: 230, diseaseType: "독감", profile: "schoolFlu" },
  { id: "jeonnam-haenam", province: "전라남도", city: "해남군", latitude: 34.5732, longitude: 126.5989, populationDensity: 86, diseaseType: "미세먼지", profile: "coastalDust" },
  { id: "jeonnam-gurye", province: "전라남도", city: "구례군", latitude: 35.2025, longitude: 127.4629, populationDensity: 63, diseaseType: "알레르기", profile: "stableClean" },
  { id: "jeonnam-wando", province: "전라남도", city: "완도군", latitude: 34.311, longitude: 126.7551, populationDensity: 84, diseaseType: "미세먼지", profile: "stableClean" },
  { id: "jeonnam-jindo", province: "전라남도", city: "진도군", latitude: 34.4868, longitude: 126.2636, populationDensity: 66, diseaseType: "독감", profile: "stableClean" },

  { id: "gyeongbuk-pohang", province: "경상북도", city: "포항시", latitude: 36.019, longitude: 129.3435, populationDensity: 970, diseaseType: "미세먼지", profile: "coastalDust" },
  { id: "gyeongbuk-gyeongju", province: "경상북도", city: "경주시", latitude: 35.8562, longitude: 129.2247, populationDensity: 310, diseaseType: "알레르기", profile: "stableClean" },
  { id: "gyeongbuk-andong", province: "경상북도", city: "안동시", latitude: 36.5684, longitude: 128.7294, populationDensity: 190, diseaseType: "독감", profile: "schoolFlu" },
  { id: "gyeongbuk-gumi", province: "경상북도", city: "구미시", latitude: 36.1195, longitude: 128.3446, populationDensity: 2400, diseaseType: "호흡기", profile: "denseRespiratory" },
  { id: "gyeongbuk-yeongju", province: "경상북도", city: "영주시", latitude: 36.8057, longitude: 128.6241, populationDensity: 180, diseaseType: "미세먼지", profile: "stableClean" },
  { id: "gyeongbuk-cheongsong", province: "경상북도", city: "청송군", latitude: 36.4363, longitude: 129.0571, populationDensity: 41, diseaseType: "알레르기", profile: "stableClean" },
  { id: "gyeongbuk-bonghwa", province: "경상북도", city: "봉화군", latitude: 36.8931, longitude: 128.7324, populationDensity: 34, diseaseType: "미세먼지", profile: "stableClean" },
  { id: "gyeongbuk-uljin", province: "경상북도", city: "울진군", latitude: 36.9931, longitude: 129.4005, populationDensity: 55, diseaseType: "미세먼지", profile: "coastalDust" },
  { id: "gyeongbuk-yecheon", province: "경상북도", city: "예천군", latitude: 36.6577, longitude: 128.4529, populationDensity: 88, diseaseType: "독감", profile: "schoolFlu" },

  { id: "gyeongnam-changwon", province: "경상남도", city: "창원시", latitude: 35.2279, longitude: 128.6811, populationDensity: 2500, diseaseType: "호흡기", profile: "denseRespiratory" },
  { id: "gyeongnam-gimhae", province: "경상남도", city: "김해시", latitude: 35.2285, longitude: 128.8894, populationDensity: 1900, diseaseType: "독감", profile: "schoolFlu" },
  { id: "gyeongnam-jinju", province: "경상남도", city: "진주시", latitude: 35.1796, longitude: 128.1076, populationDensity: 790, diseaseType: "알레르기", profile: "allergySeasonal" },
  { id: "gyeongnam-tongyeong", province: "경상남도", city: "통영시", latitude: 34.8544, longitude: 128.4332, populationDensity: 680, diseaseType: "미세먼지", profile: "coastalDust" },
  { id: "gyeongnam-geoje", province: "경상남도", city: "거제시", latitude: 34.8806, longitude: 128.6211, populationDensity: 440, diseaseType: "미세먼지", profile: "coastalDust" },
  { id: "gyeongnam-hamyang", province: "경상남도", city: "함양군", latitude: 35.5205, longitude: 127.7252, populationDensity: 68, diseaseType: "알레르기", profile: "stableClean" },
  { id: "gyeongnam-sancheong", province: "경상남도", city: "산청군", latitude: 35.4154, longitude: 127.8735, populationDensity: 59, diseaseType: "독감", profile: "stableClean" },
  { id: "gyeongnam-hapcheon", province: "경상남도", city: "합천군", latitude: 35.5666, longitude: 128.1658, populationDensity: 70, diseaseType: "미세먼지", profile: "stableClean" },
  { id: "gyeongnam-namhae", province: "경상남도", city: "남해군", latitude: 34.8378, longitude: 127.8925, populationDensity: 102, diseaseType: "미세먼지", profile: "coastalDust" },

  { id: "jeju-jeju", province: "제주특별자치도", city: "제주시", latitude: 33.4996, longitude: 126.5312, populationDensity: 540, diseaseType: "알레르기", profile: "allergySeasonal" },
  { id: "jeju-seogwipo", province: "제주특별자치도", city: "서귀포시", latitude: 33.2541, longitude: 126.5601, populationDensity: 240, diseaseType: "미세먼지", profile: "stableClean" },
];

export const regionInputs: RegionInput[] = regionSeeds.map((seed, index) => {
  const profile = scoreProfiles[seed.profile];

  return {
    id: seed.id,
    province: seed.province,
    city: seed.city,
    latitude: seed.latitude,
    longitude: seed.longitude,
    populationDensity: seed.populationDensity,
    diseaseType: seed.diseaseType,
    updatedAt: "2026-03-29 08:30",
    baseActions: profile.actions,
    dailyMetrics: makeDailyMetrics(
      profile.scores.map((score) => Math.max(10, Math.min(95, score + (index % 5) - 2))),
      {
        mobility: Math.max(20, Math.min(90, profile.mobility + (index % 4) - 1)),
        weather: Math.max(10, Math.min(90, profile.weather + (index % 3) - 1)),
        dust: Math.max(10, Math.min(95, profile.dust + (index % 4) - 2)),
      },
      index % 7,
    ),
  };
});
