import { PortfolioItem } from "./types";

export const INITIAL_PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "1",
    title: "Silence Stool (정적의 스툴)",
    description: "직선의 견고함과 최소한의 유기적 곡선이 만나는 지점에 정적의 스툴이 있습니다. 인위적인 접착제를 배제하고 전통 짜임 기법으로 완성하여, 나무 본연의 뒤틀림을 최소화하고 내구성을 극한으로 높였습니다. 소박하지만 공간의 무게중심을 잡아주는 우아한 형태감을 보여줍니다.",
    imageUrl: "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1460518451285-cd9af12a507e?q=80&w=800&auto=format&fit=crop"
    ],
    material: "북미산 월넛 원목 (American Black Walnut)",
    dimensions: "320(W) x 320(D) x 420(H) mm",
    year: "2024",
    finish: "천연 오가닉 오일 & 비즈왁스 마감 (Hand-rubbed Oil & Wax)"
  },
  {
    id: "2",
    title: "Breath of Oak Chair (참나무의 호흡 의자)",
    description: "의자의 기능에 가장 충실한 선과 면으로 직조된 오크 목재 의자입니다. 섬세하게 계산된 등받이의 각도와 시트의 완만한 굴곡은 앉는 사람에게 최상의 물리적 안락함을 줍니다. 가느다랗지만 극도로 견고한 프레임은 공간 속에서 시각적 무게를 최소화합니다.",
    imageUrl: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=800&auto=format&fit=crop"
    ],
    material: "화이트 오크 원목 (White Oak)",
    dimensions: "480(W) x 510(D) x 780(H) mm",
    year: "2025",
    finish: "덴마크산 무광 루비오 모노코트 천연 마감"
  },
  {
    id: "3",
    title: "Monolith Side Table (단자형 사이드 테이블)",
    description: "어두운 탄화 공정으로 그을린 물푸레나무의 결 위에, 세월의 흔적을 담은 천연 트래버틴 대리석을 조합한 사이드 테이블입니다. 나무의 오목하고 깊은 질감과 가공하지 않은 천연석의 원초적인 면이 극적인 시각적 조화를 이루도록 의도했습니다.",
    imageUrl: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=800&auto=format&fit=crop",
    material: "탄화 애쉬 원목 (Carbonized Ash) & 트래버틴 원석",
    dimensions: "400(W) x 400(D) x 500(H) mm",
    year: "2025",
    finish: "흑탄 스테인 에이징 & 천연 침투성 오일 마감"
  },
  {
    id: "4",
    title: "Infinite Shelving Unit (무한의 선반)",
    description: "공간을 가로지르는 수평의 단풍나무 선반과 미세하게 비례를 조정하는 세로 지지대가 기하학적인 아름다움을 선사하는 다목적 모듈 선반입니다. 황동 조인트 핀이 포인트로 작동하여 시간이 지나며 목재와 함께 우아하게 산화되어 깊이를 더합니다.",
    imageUrl: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=800&auto=format&fit=crop",
    material: "하드 메이플 (Hard Maple) & 무광 황동 핀 (Solid Brass)",
    dimensions: "1200(W) x 300(D) x 900(H) mm",
    year: "2024",
    finish: "스웨덴산 무색 천연 오일 수작업 코팅"
  },
  {
    id: "5",
    title: "Tactile Credenza (물성의 크레덴사)",
    description: "세월이 흐르며 고풍스러운 붉은 광택을 선사하는 최고급 벚나무로 만든 거실 수납장입니다. 시각적 소음을 차단하기 위해 외관의 손잡이를 과감히 없애고, 문과 프레임 사이에 숨겨진 미세한 유격을 밀어 개폐하도록 디자인하였습니다.",
    imageUrl: "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=800&auto=format&fit=crop",
    material: "블랙 체리 원목 (Black Cherry)",
    dimensions: "1600(W) x 450(D) x 650(H) mm",
    year: "2025",
    finish: "천연 월넛유 수작업 5회 중첩 브러싱 마감"
  },
  {
    id: "6",
    title: "Meditation Lounge Chair (명상의 라운지 체어)",
    description: "낮고 완만한 곡선의 좌면은 인체를 대지에 편안히 내려놓아 사유와 명상에 집중하도록 이끕니다. 견고한 월넛 원목을 깎아낸 부드러운 팔걸이의 곡선과 촉촉하고 거친 천연 리넨 소재 패브릭이 빚어내는 조화가 온전한 휴식을 만들어냅니다.",
    imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop",
    material: "북미산 월넛 원목 & 벨기에산 내추럴 린넨",
    dimensions: "720(W) x 800(D) x 680(H) mm",
    year: "2025",
    finish: "천연 오일 피니시 & 패브릭 오염 방지 가공"
  },
  {
    id: "7",
    title: "Tectonic Bench (구조적 벤치)",
    description: "약 100년 이상의 수령을 가진 한옥 고재 홍송을 수거하여 만든 벤치입니다. 비바람과 태양 아래에서 살아남아 새겨진 거친 나뭇결, 자연적인 건조 균열과 메워진 쐐기의 궤적들을 하나의 예술적인 서사로 고스란히 정돈하여 표현했습니다.",
    imageUrl: "https://images.unsplash.com/photo-1501183007986-d0d080b147f9?q=80&w=800&auto=format&fit=crop",
    material: "100년 이상 연대의 한옥 홍송 고재 (Reclaimed Pine)",
    dimensions: "1400(W) x 350(D) x 380(H) mm",
    year: "2023",
    finish: "벌꿀 추출 천연 왁스 수작업 연마 (Pure Beeswax Finish)"
  },
  {
    id: "8",
    title: "Symmetry Desk Organizer (대칭의 데스크 트레이)",
    description: "정밀한 비례와 기하학적 파티션으로 설계된 데스크 트레이 세트입니다. 월넛의 어둡고 단단한 결에 애쉬의 미려한 연한 나뭇결을 짜임 기법으로 결합하여 단 하나의 이음새도 느껴지지 않는 극상의 촉감을 구현했습니다.",
    imageUrl: "https://images.unsplash.com/photo-1517502884422-41eaaced0168?q=80&w=800&auto=format&fit=crop",
    material: "블랙 월넛 & 화이트 애쉬 복합 원목",
    dimensions: "350(W) x 240(D) x 40(H) mm",
    year: "2025",
    finish: "독일산 리보스 천연 오일 3중 마감"
  },
  {
    id: "9",
    title: "Luminous Pendant Light (잔향의 목조 조명)",
    description: "빛의 투과율을 정밀 계산하여 약 0.5mm 이하의 매우 얇은 두께로 정밀 가공된 삼나무 판재를 수작업으로 적층해 완성한 조명기구입니다. 미세한 유기적 구조를 통과하여 흘러나오는 살구색 불빛은 방 안 전체에 깊은 아늑함과 아로마를 선물합니다.",
    imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=800&auto=format&fit=crop",
    material: "극박판 가공 삼나무 (Japanese Cedar)",
    dimensions: "450(W) x 450(D) x 300(H) mm",
    year: "2024",
    finish: "천연 방염 무도장 처리 (Untreated Premium Finish)"
  },
  {
    id: "10",
    title: "Free Form Curve (Hanger)",
    description: "This unique wall-mounted hanger transcends mere function to become a sculptural art piece. It is crafted using a traditional technique where the natural application of Ott-chil (Korean lacquer) induces the wood to warp and curve. The current twelve pieces are merely the beginning; the series will continue to expand as the artist develops new patterns and explores further innovative applications of these classical methods. Following the exhibition, the entire pavilion is intentionally disassembled, and its modular components are thoughtfully repurposed into functional, high-end everyday furniture. Each piece is meticulously crafted through countless hours and elaborate dedication to transform amorphous, organic materials into a structured, refined form. The core concept embraces the natural, unpredictable warping and bending that occurs as the Ottchil dries and cures. The final, organic form is a beautiful testament to chance, dictated by the specific wood grain, environmental humidity, and the tension created by the drying lacquer, ensuring no two pieces are exactly alike. Furthermore, its modular structure allows it to be easily disassembled into a compact size, significantly optimizing packaging efficiency and transport. Beyond its striking aesthetics, the Ott-chil finish provides a natural, hygienic benefit with its inherent antibacterial properties. Even when bare, without any garments, the interplay of light and shadow on its curved surfaces maintains a powerful visual presence in any space. The hanger is not just a tool for storage, but a harmonious blend of nature, art, and utility.",
    imageUrl: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop"
    ],
    material: "Ott-chil Lacquered Wood",
    dimensions: "900(W) x 180(D) x 220(H) mm",
    year: "2025",
    finish: "Natural Korean Ott-chil Lacquer Finish",
    hasStarDrawing: true
  }
];
