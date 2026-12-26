/**
 * 견본 상품. 이름, 가격, 소재, 치수, 재고는 모두 예시이고 사진은 AI로 만들었다(docs/lowkey-images.md).
 * 사진 파일은 `public/lowkey/{상품 id}-{이름}.webp` 이다.
 */
export const groups = [
  { id: "outer", name: "아우터" },
  { id: "knit", name: "니트" },
  { id: "shirt", name: "셔츠" },
  { id: "hood", name: "후드" },
  { id: "pants", name: "팬츠" },
  { id: "denim", name: "데님" },
  { id: "shoes", name: "슈즈" },
  { id: "bag", name: "가방" },
] as const;
type Group = (typeof groups)[number]["id"];

type Item = {
  id: string;
  name: string;
  group: Group;
  price: number;
  text: string;
  /** 첫 색상은 대표 사진(look)이고, 두 번째부터는 `file` 사진을 쓴다. */
  colors: readonly { name: string; hex: string; file?: string }[];
  /** 짧은 기장부터 세 가지. */
  lengths?: readonly [string, string, string];
  sizes: readonly string[];
  /** 옵션을 잇달아 적은 품절 조합. 예: "그레이 롱 98cm L" */
  soldOut?: readonly string[];
  facts: readonly (readonly [string, string])[];
  /** 첫 칸은 사이즈. */
  measures: readonly (readonly string[])[];
  /** 전신 사진과 가까이서 찍은 사진에 붙는 제목과 글. */
  fit: readonly [string, string];
  detail: readonly [string, string];
};

const top = ["사이즈", "총장", "어깨", "가슴", "소매"];
const bottom = ["사이즈", "허리", "엉덩이", "허벅지", "밑단"];
const shoe = ["사이즈", "발 길이", "발볼"];
const SML = ["S", "M", "L"] as const;
const wideLengths = ["숏 90cm", "기본 94cm", "롱 98cm"] as const;

export const items: readonly Item[] = [
  {
    id: "wool-short-coat",
    name: "울 숏 하프코트",
    group: "outer",
    price: 118000,
    text: "골반까지 오는 짧은 울 코트예요. 어깨와 소매는 여유 있게 만들었어요.",
    colors: [
      { name: "차콜", hex: "#3a3b3d" },
      { name: "카멜", hex: "#b1824f", file: "camel" },
    ],
    sizes: SML,
    facts: [
      ["소재", "울 70%, 폴리에스터 30%"],
      ["안감", "폴리에스터 100%"],
      ["세탁", "드라이클리닝"],
    ],
    measures: [
      top,
      ["S", "64", "46", "56", "57"],
      ["M", "66", "48", "58", "58.5"],
      ["L", "68", "50", "60", "60"],
    ],
    fit: [
      "슬랙스와 입는 숏 코트",
      "허리선이 높은 슬랙스에 맞춰 안에 입은 셔츠를 넣어 보세요.",
    ],
    detail: [
      "도톰하고 단정한 울",
      "표면을 짧게 다듬은 울이라 숏 기장에도 각이 살아 있어요.",
    ],
  },
  {
    id: "corduroy-pants",
    name: "코듀로이 와이드 팬츠",
    group: "pants",
    price: 44800,
    text: "골이 선명한 코듀로이 팬츠예요. 총장은 90cm, 94cm, 98cm 중에서 고를 수 있어요.",
    colors: [
      { name: "브라운", hex: "#3f281d" },
      { name: "크림", hex: "#e6dcc6", file: "cream" },
    ],
    lengths: wideLengths,
    sizes: SML,
    soldOut: ["크림 롱 98cm L"],
    facts: [
      ["소재", "면 98%, 폴리우레탄 2%"],
      ["핏", "허벅지부터 밑단까지 넉넉한 와이드"],
      ["세탁", "뒤집어서 찬물 세탁"],
    ],
    measures: [
      bottom,
      ["S", "37", "50", "31", "23"],
      ["M", "39", "52", "32", "23.5"],
      ["L", "41", "54", "33", "24"],
    ],
    fit: [
      "겨울 하의에 색 하나",
      "세로 골이 시선을 위아래로 이어 줍니다. 짧은 카디건과 함께 입어 보세요.",
    ],
    detail: [
      "손끝에 닿는 골",
      "굵지도 가늘지도 않은 골이라 부해 보이지 않아요.",
    ],
  },
  {
    id: "cable-knit",
    name: "소프트 케이블 라운드 니트",
    group: "knit",
    price: 36900,
    text: "입체적인 케이블 조직과 짧은 밑단 시보리가 특징이에요. 단정한 슬랙스와 잘 어울립니다.",
    colors: [
      { name: "오트밀", hex: "#cfc3b0" },
      { name: "차콜", hex: "#434446", file: "charcoal" },
    ],
    sizes: SML,
    facts: [
      ["소재", "면 60%, 아크릴 40%"],
      ["두께", "한 장으로 입는 보통 두께"],
      ["세탁", "찬물 손세탁, 뉘어서 건조"],
    ],
    measures: [
      top,
      ["S", "61", "49", "54", "55"],
      ["M", "63", "51", "56", "56.5"],
      ["L", "65", "53", "58", "58"],
    ],
    fit: [
      "앞만 살짝 넣어 보세요",
      "시보리가 짧아 앞을 넣어도 뭉치지 않고 허리선이 또렷해져요.",
    ],
    detail: [
      "도톰하게 올라온 꽈배기",
      "빛을 받으면 무늬가 더 깊어 보이는 짜임입니다.",
    ],
  },
  {
    id: "wide-denim",
    name: "워시드 와이드 데님 팬츠",
    group: "denim",
    price: 42800,
    text: "허리에서 밑단까지 곧게 떨어지는 와이드 데님이에요. 운동화 위에 가볍게 닿는 길이를 골라보세요.",
    colors: [{ name: "미디엄 블루", hex: "#5f7f9e" }],
    lengths: wideLengths,
    sizes: ["S", "M", "L", "XL"],
    soldOut: ["미디엄 블루 숏 90cm XL"],
    facts: [
      ["소재", "면 100%"],
      ["핏", "밑단까지 곧은 와이드"],
      ["세탁", "첫 세탁은 단독으로, 뒤집어서"],
    ],
    measures: [
      bottom,
      ["S", "37", "50", "31", "24"],
      ["M", "39", "52", "32", "24.5"],
      ["L", "41", "54", "33", "25"],
      ["XL", "43", "56", "34", "25.5"],
    ],
    fit: [
      "밑단 워싱을 살리려면",
      "평소 입는 바지와 총장을 비교해 밑단을 자르지 않고 입을 길이를 골라 보세요.",
    ],
    detail: [
      "자연스럽게 빠진 물",
      "허벅지만 옅게 빼서 정면에서 다리가 곧아 보입니다.",
    ],
  },
  {
    id: "short-puffer",
    name: "숏 퀼팅 푸퍼",
    group: "outer",
    price: 98000,
    text: "부피는 살리고 길이는 허리에서 끊었어요. 와이드 팬츠 위에 툭 걸치기 좋습니다.",
    colors: [{ name: "올리브", hex: "#4b4c34" }],
    sizes: SML,
    facts: [
      ["겉감", "나일론 100%"],
      ["충전재", "폴리에스터 100%"],
      ["세탁", "중성세제로 찬물 세탁"],
    ],
    measures: [
      top,
      ["S", "58", "50", "62", "60"],
      ["M", "60", "52", "64", "61.5"],
      ["L", "62", "54", "66", "63"],
    ],
    fit: [
      "골반 위로 오는 짧은 패딩",
      "밑단에 밴드를 넣어 허리 쪽으로 갈수록 폭이 좁아져요.",
    ],
    detail: ["넓게 나눈 퀼팅", "칸이 넓어 부피는 살고 선은 단순해요."],
  },
  {
    id: "stripe-shirt",
    name: "핀 스트라이프 코튼 셔츠",
    group: "shirt",
    price: 32900,
    text: "잔잔한 세로 줄무늬 셔츠예요. 흰 티셔츠에 가볍게 걸쳐 입어보세요.",
    colors: [{ name: "스카이 블루", hex: "#a9c3e3" }],
    sizes: SML,
    facts: [
      ["소재", "면 100%"],
      ["핏", "걸쳐 입기 좋은 여유 있는 핏"],
      ["세탁", "찬물 세탁, 낮은 온도로 다림질"],
    ],
    measures: [
      top,
      ["S", "67", "49", "56", "56"],
      ["M", "69", "51", "58", "57.5"],
      ["L", "71", "53", "60", "59"],
    ],
    fit: [
      "열어 두면 세로선이 셋",
      "줄무늬와 앞여밈이 나란히 떨어져 상체가 길어 보여요.",
    ],
    detail: [
      "가까이서 보이는 줄",
      "멀리서는 하늘색, 가까이서는 가는 줄무늬입니다.",
    ],
  },
  {
    id: "retro-sneakers",
    name: "레트로 스웨이드 스니커즈",
    group: "shoes",
    price: 58900,
    text: "둥근 앞코와 톤온톤 배색의 스니커즈예요. 넓은 데님 밑단 아래로 앞코가 살짝 보이게 신어보세요.",
    colors: [{ name: "아이보리", hex: "#e4ddcf" }],
    sizes: ["250", "255", "260", "265", "270", "275"],
    soldOut: ["아이보리 275"],
    facts: [
      ["겉감", "스웨이드, 나일론"],
      ["굽", "3cm"],
      ["관리", "마른 솔로 결을 따라 털기"],
    ],
    measures: [
      shoe,
      ["250", "25", "9.6"],
      ["255", "25.5", "9.7"],
      ["260", "26", "9.8"],
      ["265", "26.5", "9.9"],
      ["270", "27", "10"],
      ["275", "27.5", "10.1"],
    ],
    fit: [
      "앞코만 보이게",
      "낮고 둥근 앞코라 넓은 밑단 아래에서도 묻히지 않아요.",
    ],
    detail: ["아이보리와 토프", "아이보리에 톤이 비슷한 토프를 더해 배색이 은은해요."],
  },
  {
    id: "v-neck-cardigan",
    name: "브이넥 숏 카디건",
    group: "knit",
    price: 46900,
    text: "셔츠 위에도 티셔츠 위에도 걸치는 숏 카디건이에요. 허리 바로 아래에서 끝나요.",
    colors: [{ name: "차콜 멜란지", hex: "#4a4b4d" }],
    sizes: SML,
    facts: [
      ["소재", "울 30%, 아크릴 50%, 나일론 20%"],
      ["두께", "간절기부터 겨울 이너까지"],
      ["세탁", "드라이클리닝 권장"],
    ],
    measures: [
      top,
      ["S", "59", "47", "53", "56"],
      ["M", "61", "49", "55", "57.5"],
      ["L", "63", "51", "57", "59"],
    ],
    fit: [
      "셔츠 한 장이 달라져요",
      "아래 단추 하나만 풀면 허리에 맞춰 자연스럽게 벌어집니다.",
    ],
    detail: [
      "깊은 브이넥",
      "목선이 길어 보이고 안에 입은 셔츠 깃이 깔끔하게 보여요.",
    ],
  },
  {
    id: "tuck-slacks",
    name: "원턱 세미와이드 슬랙스",
    group: "pants",
    price: 39800,
    text: "앞 주름을 한 번 잡아 허벅지에 여유를 뒀어요. 셔츠를 넣어 입으면 허리선이 또렷해집니다.",
    colors: [
      { name: "블랙", hex: "#1c1c1d" },
      { name: "그레이", hex: "#6a6c70", file: "gray" },
    ],
    lengths: wideLengths,
    sizes: ["S", "M", "L", "XL"],
    soldOut: ["그레이 숏 90cm XL"],
    facts: [
      ["소재", "폴리에스터 68%, 레이온 28%, 폴리우레탄 4%"],
      ["핏", "원턱 세미와이드"],
      ["세탁", "세탁망에 넣어 찬물 세탁"],
    ],
    measures: [
      bottom,
      ["S", "36", "49", "30.5", "21.5"],
      ["M", "38", "51", "31.5", "22"],
      ["L", "40", "53", "32.5", "22.5"],
      ["XL", "42", "55", "33.5", "23"],
    ],
    fit: [
      "구두에 맞춰 고르는 기장",
      "앞주름이 곧게 내려오도록 밑단이 구두에 살짝 닿는 길이를 골라 보세요.",
    ],
    detail: ["주름은 한 번만", "앉아도 당기지 않을 만큼만 여유를 뒀습니다."],
  },
  {
    id: "pigment-hoodie",
    name: "피그먼트 크롭 후드 집업",
    group: "hood",
    price: 45900,
    text: "빈티지한 워싱과 넉넉한 후드가 돋보여요. 밑단이 골반 위에 머물러 와이드 팬츠와 잘 맞습니다.",
    colors: [
      { name: "차콜", hex: "#4a4b4e" },
      { name: "카키", hex: "#6f6c55", file: "khaki" },
    ],
    sizes: SML,
    facts: [
      ["소재", "면 100%"],
      ["가공", "피그먼트 워싱"],
      ["세탁", "물 빠짐이 있어 단독 세탁"],
    ],
    measures: [
      top,
      ["S", "59", "54", "58", "56"],
      ["M", "61", "56", "60", "57.5"],
      ["L", "63", "58", "62", "59"],
    ],
    fit: ["후드는 크게, 기장은 짧게", "앉아도 밑단이 엉덩이에 깔리지 않아요."],
    detail: [
      "솔기마다 다른 색",
      "꿰맨 자리의 물이 더 빠져 오래 입은 듯한 느낌이 납니다.",
    ],
  },
  {
    id: "oxford-shirt",
    name: "크롭 옥스퍼드 셔츠",
    group: "shirt",
    price: 34900,
    text: "바지 밖으로 꺼내 입기 좋은 짧은 셔츠예요. 어깨는 여유 있는 레귤러 핏입니다.",
    colors: [
      { name: "화이트", hex: "#f4f4f1" },
      { name: "스카이", hex: "#b9cfe6", file: "blue" },
    ],
    sizes: SML,
    facts: [
      ["소재", "면 100%"],
      ["핏", "어깨가 편한 레귤러"],
      ["세탁", "찬물 세탁, 젖었을 때 다림질"],
    ],
    measures: [
      top,
      ["S", "62", "46", "53", "57"],
      ["M", "64", "48", "55", "58.5"],
      ["L", "66", "50", "57", "60"],
    ],
    fit: [
      "꺼내 입어도 단정하게",
      "밑단이 바지 지퍼 중간쯤에서 끝나 다리를 가리지 않아요.",
    ],
    detail: ["단추로 잡은 깃", "니트 안에 입어도 깃이 눕지 않습니다."],
  },
  {
    id: "black-denim",
    name: "워시드 블랙 세미와이드 데님",
    group: "denim",
    price: 43800,
    text: "새까맣지 않은 물 빠진 블랙이에요. 슬랙스보다 편하고 청바지보다 차분합니다.",
    colors: [{ name: "워시드 블랙", hex: "#46474a" }],
    lengths: wideLengths,
    sizes: ["S", "M", "L", "XL"],
    facts: [
      ["소재", "면 99%, 폴리우레탄 1%"],
      ["핏", "무릎부터 곧은 세미와이드"],
      ["세탁", "첫 세탁은 단독으로, 뒤집어서"],
    ],
    measures: [
      bottom,
      ["S", "36.5", "49", "30", "22"],
      ["M", "38.5", "51", "31", "22.5"],
      ["L", "40.5", "53", "32", "23"],
      ["XL", "42.5", "55", "33", "23.5"],
    ],
    fit: [
      "후드에도 코트에도",
      "폭을 조금 줄여 두꺼운 상의와 입어도 무겁지 않아요.",
    ],
    detail: [
      "같은 색 실로 박음질",
      "스티치가 튀지 않아 멀리서 보면 슬랙스 같아요.",
    ],
  },
  {
    id: "flannel-shirt",
    name: "브러시드 체크 셔츠",
    group: "shirt",
    price: 38900,
    text: "안쪽까지 부드럽게 기모를 낸 체크 셔츠예요. 티셔츠 위에 겉옷처럼 걸쳐 보세요.",
    colors: [{ name: "브라운 체크", hex: "#80604a" }],
    sizes: SML,
    facts: [
      ["소재", "면 100% 기모"],
      ["핏", "겉옷으로 입는 여유 있는 핏"],
      ["세탁", "찬물 세탁, 자연 건조"],
    ],
    measures: [
      top,
      ["S", "66", "50", "58", "56"],
      ["M", "68", "52", "60", "57.5"],
      ["L", "70", "54", "62", "59"],
    ],
    fit: [
      "주말엔 이거 한 장",
      "검정 바지 위에 걸치면 체크만 남아 코디가 쉬워져요.",
    ],
    detail: ["갈색, 크림, 짙은 초록", "세 가지 색이라 검정에도 청바지에도 어울립니다."],
  },
  {
    id: "derby-shoes",
    name: "플레인토 더비 슈즈",
    group: "shoes",
    price: 69800,
    text: "장식 없는 앞코에 도톰한 밑창을 붙였어요. 슬랙스에도 코듀로이에도 신습니다.",
    colors: [{ name: "블랙", hex: "#18181a" }],
    sizes: ["250", "255", "260", "265", "270", "275"],
    facts: [
      ["겉감", "소가죽"],
      ["굽", "4cm"],
      ["관리", "마른 천으로 닦고 구두 크림 바르기"],
    ],
    measures: [
      shoe,
      ["250", "25", "9.7"],
      ["255", "25.5", "9.8"],
      ["260", "26", "9.9"],
      ["265", "26.5", "10"],
      ["270", "27", "10.1"],
      ["275", "27.5", "10.2"],
    ],
    fit: [
      "바지 끝을 받쳐 주는 구두",
      "도톰한 앞코가 넓은 밑단을 가볍게 눌러 줘요.",
    ],
    detail: [
      "앞코엔 아무것도 없이",
      "절개가 없어 신을수록 주름이 자연스럽게 잡힙니다.",
    ],
  },
  {
    id: "half-zip-knit",
    name: "립 하프집업 니트",
    group: "knit",
    price: 42900,
    text: "지퍼를 올리면 단정하고 내리면 편안해요. 재킷 안에 입기 좋은 얇은 골지 니트입니다.",
    colors: [
      { name: "네이비", hex: "#1b2136" },
      { name: "라이트 그레이", hex: "#a7aaac", file: "gray" },
    ],
    sizes: SML,
    facts: [
      ["소재", "면 55%, 나일론 45%"],
      ["두께", "겹쳐 입기 좋은 얇은 두께"],
      ["세탁", "찬물 손세탁, 뉘어서 건조"],
    ],
    measures: [
      top,
      ["S", "60", "46", "51", "57"],
      ["M", "62", "48", "53", "58.5"],
      ["L", "64", "50", "55", "60"],
    ],
    fit: [
      "앉아 있는 날에도 반듯하게",
      "골지가 몸을 따라 붙었다가 제자리로 돌아와요.",
    ],
    detail: ["작게 단 지퍼", "반쯤 내리면 흰 티셔츠가 한 줄 보입니다."],
  },
  {
    id: "chino-pants",
    name: "테이퍼드 코튼 치노",
    group: "pants",
    price: 37900,
    text: "허벅지는 여유 있고 발목으로 갈수록 좁아져요. 총장은 87cm, 91cm, 95cm로 다른 팬츠보다 3cm 짧아요.",
    colors: [
      { name: "베이지", hex: "#cbb693" },
      { name: "카키", hex: "#5c6040", file: "khaki" },
    ],
    lengths: ["숏 87cm", "기본 91cm", "롱 95cm"],
    sizes: SML,
    facts: [
      ["소재", "면 97%, 폴리우레탄 3%"],
      ["핏", "발목이 좁은 테이퍼드"],
      ["세탁", "찬물 세탁, 낮은 온도로 다림질"],
    ],
    measures: [
      bottom,
      ["S", "37", "49", "30", "17.5"],
      ["M", "39", "51", "31", "18"],
      ["L", "41", "53", "32", "18.5"],
    ],
    fit: [
      "발목에서 딱 끝나는 바지",
      "밑단이 쌓이지 않아 운동화와 바지 사이가 깨끗해요.",
    ],
    detail: ["촘촘한 트윌", "주름이 덜 가고 다림질 선이 오래 남습니다."],
  },
  {
    id: "cream-hoodie",
    name: "헤비 코튼 숏 후드",
    group: "hood",
    price: 43900,
    text: "두꺼운 면으로 모양이 잡힌 후드예요. 시보리가 골반뼈에 걸려 다리를 가리지 않아요.",
    colors: [{ name: "크림", hex: "#ddd6c7" }],
    sizes: SML,
    facts: [
      ["소재", "면 100%"],
      ["두께", "겨울에도 입는 두꺼운 쭈리"],
      ["세탁", "뒤집어서 찬물 세탁"],
    ],
    measures: [
      top,
      ["S", "60", "54", "58", "56"],
      ["M", "62", "56", "60", "57.5"],
      ["L", "64", "58", "62", "59"],
    ],
    fit: [
      "하나만 입어도 모양이 나요",
      "두 겹 후드가 서 있어 얼굴 주변이 허전하지 않아요.",
    ],
    detail: ["묵직한 면", "흐르지 않고 어깨부터 툭 떨어지는 두께입니다."],
  },
  {
    id: "halfmoon-bag",
    name: "나일론 하프문 크로스백",
    group: "bag",
    price: 24800,
    text: "몸을 따라 부드럽게 감기는 반달 모양 가방이에요. 스트랩을 줄여 가슴 높이에 메어보세요.",
    colors: [{ name: "블랙", hex: "#1d1d1f" }],
    sizes: ["FREE"],
    facts: [
      ["소재", "나일론 100%"],
      ["끈 길이", "70cm에서 120cm까지 조절"],
      ["수납", "큰 칸 하나, 안주머니 하나"],
    ],
    measures: [
      ["사이즈", "가로", "세로", "폭"],
      ["FREE", "38", "22", "10"],
    ],
    fit: ["높게 멜수록 좋아요", "가방이 가슴에 있으면 시선도 함께 올라갑니다."],
    detail: ["가볍게 잡힌 주름", "물건을 넣으면 반달 모양이 더 살아나요."],
  },
  {
    id: "leather-blouson",
    name: "빈티지 레더 숏 블루종",
    group: "outer",
    price: 79800,
    text: "허리선에 맞춘 짧은 블루종이에요. 여유 있는 어깨와 좁아지는 밑단이 자연스러운 볼륨을 만듭니다.",
    colors: [{ name: "에스프레소", hex: "#4b332a" }],
    sizes: SML,
    soldOut: ["에스프레소 L"],
    facts: [
      ["겉감", "합성 가죽"],
      ["안감", "폴리에스터 100%"],
      ["관리", "마른 천으로 닦기, 물세탁 금지"],
    ],
    measures: [
      top,
      ["S", "57", "49", "57", "58"],
      ["M", "59", "51", "59", "59.5"],
      ["L", "61", "53", "61", "61"],
    ],
    fit: [
      "와이드 데님과 입는 블루종",
      "밑단이 허리선에 닿아 통이 넓은 데님과 잘 어울려요.",
    ],
    detail: [
      "빛에 따라 다른 갈색",
      "색을 고르게 입히지 않아 빈티지 가죽처럼 보여요.",
    ],
  },
  {
    id: "canvas-tote",
    name: "헤비 캔버스 토트백",
    group: "bag",
    price: 21800,
    text: "노트북과 도시락이 함께 들어가는 캔버스 가방이에요. 끈이 길지 않아 옆구리에 붙습니다.",
    colors: [
      { name: "에크루", hex: "#ddd3bd" },
      { name: "블랙", hex: "#242425", file: "black" },
    ],
    sizes: ["FREE"],
    facts: [
      ["소재", "면 캔버스 100%"],
      ["끈 길이", "56cm"],
      ["수납", "큰 칸 하나, 안주머니 하나"],
    ],
    measures: [
      ["사이즈", "가로", "세로", "폭"],
      ["FREE", "38", "36", "12"],
    ],
    fit: [
      "어깨에 멨을 때 길이",
      "끈을 짧게 달아 가방 바닥이 골반 옆에서 멈춥니다.",
    ],
    detail: [
      "두 번 박은 손잡이",
      "손잡이와 가방이 만나는 부분을 사각형으로 한 번 더 박았어요.",
    ],
  },
];

export const banners = [
  {
    file: "campaign-1",
    alt: "갈색 가죽 블루종을 입고 벽에 기댄 남자",
    eyebrow: "26 FW COLLECTION",
    title: "Shorter, Better.",
    text: "160–170cm를 위한 팬츠, 숏·기본·롱",
    action: "기장별 팬츠 보기",
    href: "/products?edit=length",
  },
  {
    file: "campaign-2",
    alt: "차콜 후드와 와이드 데님을 입고 계단에 앉은 남자",
    eyebrow: "DENIM SERIES",
    title: "Denim Days",
    text: "수선 없이 고르는 세 가지 데님 기장",
    action: "데님 보기",
    href: "/products?category=denim",
  },
  {
    file: "campaign-3",
    alt: "크림색 케이블 니트를 입고 나무 벽 앞에 선 남자",
    eyebrow: "KNIT COLLECTION",
    title: "Soft Layers",
    text: "촘촘한 짜임과 허리선에 맞춘 짧은 기장",
    action: "니트 보기",
    href: "/products?category=knit",
  },
] as const;

export const collections = [
  {
    title: "WEEKLY PICK",
    ids: [
      "wide-denim",
      "cable-knit",
      "leather-blouson",
      "tuck-slacks",
      "stripe-shirt",
      "pigment-hoodie",
      "retro-sneakers",
      "halfmoon-bag",
    ],
  },
  {
    title: "SHORT, REGULAR, LONG",
    ids: ["corduroy-pants", "black-denim", "chino-pants", "tuck-slacks"],
  },
] as const;

export const looks = [
  {
    title: "City Brown",
    file: "campaign-1",
    ids: ["leather-blouson", "wide-denim", "retro-sneakers"],
  },
  {
    title: "Gray Morning",
    file: "look-gray-morning",
    ids: ["wool-short-coat", "half-zip-knit", "tuck-slacks", "derby-shoes"],
  },
  {
    title: "Off Duty",
    file: "campaign-2",
    ids: ["pigment-hoodie", "wide-denim", "retro-sneakers"],
  },
  {
    title: "Library Hour",
    file: "look-library-hour",
    ids: ["v-neck-cardigan", "oxford-shirt", "corduroy-pants", "derby-shoes"],
  },
  {
    title: "Soft Balance",
    file: "campaign-3",
    ids: ["cable-knit", "tuck-slacks", "halfmoon-bag"],
  },
  {
    title: "Cold Walk",
    file: "look-cold-walk",
    ids: ["short-puffer", "cream-hoodie", "black-denim"],
  },
  {
    title: "Blue Errand",
    file: "look-blue-errand",
    ids: ["stripe-shirt", "chino-pants", "canvas-tote"],
  },
  {
    title: "Saturday Check",
    file: "look-saturday-check",
    ids: ["flannel-shirt", "black-denim", "retro-sneakers"],
  },
] as const;
