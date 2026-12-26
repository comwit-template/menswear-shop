import type { ContentBlock } from "@/lib/content";
import { freshCoupon } from "@/lib/commerce";
import type { ImageAsset } from "@/lib/image";
import { kstMidnight } from "@/lib/kst";
import type { SampleContent } from "./content";
import { items } from "./items";

/**
 * 견본 이벤트, 쿠폰, 매거진, 공지, 자주 묻는 것. 가게를 열 때 `pnpm seed:catalog` 가 DB 로 옮긴다.
 * 배송과 교환 규칙은 예시이니 실제 규칙으로 바꾼다. 상품은 items.ts 의 id 로 적는다.
 */
const wide = (name: string): ImageAsset => ({
  url: `/lowkey/${name}.webp`,
  ...(name.startsWith("campaign")
    ? { width: 1983, height: 793 }
    : name.endsWith("-height") || name.startsWith("event-")
      ? { width: 1500, height: 1000 }
      : { width: 1400, height: 1120 }),
});
const tall = (name: string): ImageAsset => ({
  url: `/lowkey/${name}.webp`,
  width: 1120,
  height: 1400,
  thumb: `/lowkey/${name}-s.webp`,
});
const text = (markdown: string): ContentBlock => ({ type: "text", markdown });
const image = (
  photo: ImageAsset,
  alt: string,
  caption?: string,
): ContentBlock => ({ type: "image", image: photo, alt, caption });
const products = (title: string, ...productIds: string[]): ContentBlock => ({
  type: "products",
  title,
  productIds,
});
const idsOf = (...groups: string[]) =>
  items.filter((item) => groups.includes(item.group)).map((item) => item.id);

export function sampleContent(now = Date.now()): SampleContent {
  /** 오늘 자정에서 며칠 떨어진 자정. 언제 열어도 진행 중으로 보인다. */
  const day = (offset: number) => kstMidnight(now, offset);
  return {
    announcements: [
      {
        text: "5만원 이상 무료배송",
        href: "/notices",
        startsAt: null,
        endsAt: null,
        enabled: true,
      },
      {
        text: "내 기장 찾기 위크, 바지 5,000원 쿠폰",
        href: "/events/find-your-length",
        startsAt: day(-3),
        endsAt: day(11),
        enabled: true,
      },
    ],
    coupons: [
      {
        ...freshCoupon(),
        id: "HELLO3000",
        code: "HELLO3000",
        name: "반가워요 쿠폰",
        value: 3000,
        minAmount: 30000,
      },
      {
        ...freshCoupon(),
        id: "PANTS5000",
        code: "PANTS5000",
        name: "내 기장 바지 쿠폰",
        value: 5000,
        minAmount: 40000,
        productIds: idsOf("pants", "denim"),
        startsAt: day(-3),
        endsAt: day(11),
      },
      {
        ...freshCoupon(),
        id: "OUTER10",
        code: "OUTER10",
        name: "겨울 아우터 쿠폰",
        type: "percent",
        value: 10,
        maxDiscount: 15000,
        productIds: idsOf("outer"),
        startsAt: day(-8),
        endsAt: day(20),
      },
    ],
    events: [
      {
        slug: "find-your-length",
        title: "내 기장 찾기 위크",
        summary: "숏, 기본, 롱. 키를 적으면 수선 없이 입을 기장을 골라 드려요.",
        image: wide("event-length"),
        mobileImage: tall("event-length-m"),
        couponId: "PANTS5000",
        startsAt: day(-3),
        endsAt: day(11),
        status: "published",
        body: [
          text(
            "## 같은 바지, 다른 기장\n\n바지 다섯 가지를 숏, 기본, 롱으로 만들었어요. 허리와 허벅지는 그대로 두고 길이만 4cm씩 달라요.\n\n상품에서 **내 키 설정**을 누르고 키를 적어 보세요. 맞는 기장이 먼저 골라져 있어요.",
          ),
          image(
            wide("wide-denim-height"),
            "키가 다른 세 사람이 같은 와이드 데님을 각자의 기장으로 입은 모습",
            "왼쪽부터 숏, 기본, 롱",
          ),
          products(
            "세 가지 기장으로 나온 바지",
            "wide-denim",
            "black-denim",
            "tuck-slacks",
            "corduroy-pants",
            "chino-pants",
          ),
        ],
      },
      {
        slug: "winter-outer",
        title: "겨울 아우터 기획전",
        summary: "골반에서 끝나는 코트와 푸퍼. 다리가 짧아 보이지 않아요.",
        image: wide("look-cold-walk"),
        mobileImage: tall("short-puffer-fit"),
        couponId: "OUTER10",
        startsAt: day(-8),
        endsAt: day(20),
        status: "published",
        body: [
          text(
            "## 밑단이 골반에서 끝나는 아우터\n\n긴 아우터는 다리를 가려요. 총장을 줄이고 소매와 어깨는 여유 있게 남긴 세 벌을 골랐어요.",
          ),
          products(
            "이번 겨울 아우터",
            "wool-short-coat",
            "short-puffer",
            "leather-blouson",
          ),
          image(
            tall("wool-short-coat-detail"),
            "차콜 울 코트의 깃과 단추를 가까이서 찍은 사진",
          ),
          text(
            "## 안에 입기 좋은 것\n\n짧은 아우터 안에는 밑단이 삐져나오지 않는 상의가 편해요.",
          ),
          products(
            "함께 입는 상의",
            "half-zip-knit",
            "cream-hoodie",
            "v-neck-cardigan",
          ),
        ],
      },
      {
        slug: "work-setup",
        title: "출근 셋업",
        summary: "슬랙스 하나로 닷새를 입는 조합.",
        image: wide("look-gray-morning"),
        mobileImage: tall("half-zip-knit-fit"),
        couponId: "HELLO3000",
        startsAt: day(-9),
        endsAt: day(13),
        status: "published",
        body: [
          text(
            "## 바지는 두 벌이면 충분해요\n\n검은 슬랙스와 베이지 치노를 번갈아 입고, 위만 바꿔 보세요.",
          ),
          products("아래", "tuck-slacks", "chino-pants", "derby-shoes"),
          image(
            wide("look-library-hour"),
            "카디건과 셔츠, 코듀로이 팬츠를 입고 책장 앞에 선 남자",
          ),
          products(
            "위",
            "oxford-shirt",
            "stripe-shirt",
            "half-zip-knit",
            "v-neck-cardigan",
          ),
        ],
      },
      {
        slug: "autumn-knit",
        title: "가을 니트 기획전",
        summary: "허리선에서 끝나는 니트 세 벌.",
        image: wide("campaign-3"),
        mobileImage: tall("cable-knit-fit"),
        couponId: null,
        startsAt: day(-45),
        endsAt: day(-15),
        status: "published",
        body: [
          text(
            "## 짧은 니트가 편한 이유\n\n밑단 시보리가 허리선에 걸려서 바지 위로 접히지 않아요. 앞을 넣어 입지 않아도 비율이 살아요.",
          ),
          products("", "cable-knit", "half-zip-knit", "v-neck-cardigan"),
        ],
      },
    ],
    articles: [
      {
        slug: "how-to-choose-length",
        title: "바지 기장, 숫자로 고르는 법",
        summary: "집에 있는 바지 한 벌과 줄자만 있으면 돼요.",
        image: tall("chino-pants-fit"),
        status: "published",
        publishedAt: day(-4),
        body: [
          text(
            "수선집에 맡길 때마다 2cm를 더 자를지 고민했다면, 잘 맞는 바지부터 재 보세요. 허리 밴드 윗선에서 밑단까지 바깥쪽 옆선을 따라 잰 길이가 **총장**이에요.",
          ),
          text(
            "## 1. 신발을 신고 잰다\n\n맨발로 재면 1–2cm 짧게 나와요. 자주 신는 신발을 신고, 밑단이 발등에 한 번 닿는 길이를 찾아보세요.\n\n## 2. 통이 넓을수록 길게\n\n와이드 팬츠는 밑단이 신발을 덮어도 어색하지 않아요. 테이퍼드 팬츠는 복숭아뼈가 살짝 보이는 쪽이 깔끔하고요.\n\n## 3. 키로 가늠한다\n\n재기 어렵다면 키를 기준으로 보세요. 162cm까지는 숏, 163–168cm는 기본, 169cm부터는 롱을 먼저 권해요.",
          ),
          image(
            wide("event-measure"),
            "치노 팬츠 옆선을 따라 허리에서 밑단까지 줄자를 댄 손",
          ),
          products(
            "기장을 고를 수 있는 바지",
            "chino-pants",
            "tuck-slacks",
            "wide-denim",
          ),
        ],
      },
      {
        slug: "shoes-for-wide-denim",
        title: "와이드 데님에는 어떤 신발?",
        summary: "밑단이 넓을수록 신발 앞코를 먼저 보세요.",
        image: tall("retro-sneakers-look"),
        status: "published",
        publishedAt: day(-11),
        body: [
          text(
            "통이 넓은 바지는 신발을 반쯤 덮어요. 그래서 전체 모양보다 **밖으로 보이는 앞코**가 인상을 정해요.\n\n## 납작한 스니커즈\n\n밑창이 얇고 앞코가 둥근 스니커즈는 밑단이 자연스럽게 떨어져요. 매일 신기에도 편하고요.",
          ),
          image(
            tall("retro-sneakers-detail"),
            "아이보리 스웨이드 스니커즈의 앞코와 끈을 가까이서 찍은 사진",
          ),
          text(
            "## 앞코가 단단한 더비\n\n조금 갖춰 입고 싶은 날에는 더비 슈즈를 신어 보세요. 밑단이 앞코에 걸려 한 번 접히면 다리가 길어 보여요.",
          ),
          image(
            tall("story-derby"),
            "와이드 데님 밑단이 검은 더비 슈즈 앞코에 걸려 한 번 접힌 모습",
          ),
          products("", "wide-denim", "retro-sneakers", "derby-shoes"),
        ],
      },
      {
        slug: "under-a-short-coat",
        title: "숏 코트 안에 입는 것",
        summary: "코트보다 길게 나오는 상의만 피하면 쉬워요.",
        image: tall("wool-short-coat-fit"),
        status: "published",
        publishedAt: day(-19),
        body: [
          text(
            "숏 코트는 총장이 65cm 안팎이에요. 안에 입은 옷이 그보다 길면 밑단이 층층이 보여요. 상의 총장을 먼저 확인해 보세요.\n\n- 셔츠는 앞만 넣어 입는다\n- 니트는 시보리가 허리선에 오는 것을 고른다\n- 후드는 모자가 코트 깃 위로 올라오게 꺼낸다",
          ),
          image(
            wide("look-gray-morning"),
            "차콜 숏 코트에 하프집업 니트와 슬랙스를 입은 남자",
          ),
          products(
            "이 조합으로 입었어요",
            "wool-short-coat",
            "half-zip-knit",
            "tuck-slacks",
            "derby-shoes",
          ),
        ],
      },
      {
        slug: "keep-your-knit",
        title: "니트가 늘어나지 않게 두는 법",
        summary: "옷걸이 대신 접어서, 빨래는 눕혀서.",
        image: tall("story-knit"),
        status: "published",
        publishedAt: day(-27),
        body: [
          text(
            "니트는 제 무게로 늘어나요. 옷걸이에 걸어 두면 어깨에 뿔이 생기고 총장이 길어져요.\n\n## 접는 순서\n\n1. 앞면을 아래로 두고 양쪽 소매를 등 쪽으로 접는다\n2. 아래에서 위로 반을 접는다\n3. 무거운 것을 아래, 가벼운 것을 위에 둔다\n\n## 빨래\n\n뒤집어서 찬물에 울 세제로 짧게 빨고, 수건 위에 눕혀 말려요. 상품마다 세탁 방법이 다르니 상세의 **세탁** 항목을 먼저 봐 주세요.",
          ),
          products("", "cable-knit", "half-zip-knit", "v-neck-cardigan"),
        ],
      },
    ],
    notices: [
      {
        id: "shipping",
        title: "배송 안내",
        pinned: true,
        status: "published",
        publishedAt: day(-30),
        content:
          "평일 오후 2시 전에 결제한 주문은 그날 보내요. 주말과 공휴일에 들어온 주문은 다음 평일에 보내요.\n\n- 기본 배송비 3,000원\n- 상품 금액 50,000원 이상 무료배송(쿠폰을 쓰기 전 금액 기준)\n- 제주와 섬 지역은 하루 이틀 더 걸려요\n\n보낸 뒤에는 주문 상세에서 송장 번호를 볼 수 있어요.",
      },
      {
        id: "coupon-guide",
        title: "쿠폰은 이렇게 쓰세요",
        pinned: false,
        status: "published",
        publishedAt: day(-3),
        content:
          "이벤트나 마이페이지의 **쿠폰**에서 받은 뒤, 주문서에서 고르면 돼요.\n\n- 주문 한 건에 한 장을 써요\n- 배송비는 깎이지 않아요\n- 결제하지 않고 취소한 주문의 쿠폰은 바로 돌아와요\n- 결제한 뒤 환불하면 쿠폰은 돌아오지 않고, 실제로 낸 금액을 돌려드려요",
      },
      {
        id: "exchange",
        title: "교환과 반품 접수",
        pinned: false,
        status: "published",
        publishedAt: day(-16),
        content:
          "옷을 받은 날부터 7일 안에 이메일로 알려 주세요. 주문 번호와 바꿀 사이즈를 함께 적어 주시면 빨라요.\n\n입어 본 뒤 향이나 얼룩이 남았거나 택을 뗀 옷은 바꿔 드리기 어려워요. 잘못 보냈거나 불량인 옷은 배송비를 받지 않고 바꿔 드려요.",
      },
      {
        id: "review-guide",
        title: "리뷰에 키를 적어 주세요",
        pinned: false,
        status: "published",
        publishedAt: day(-24),
        content:
          "옷을 보낸 뒤부터 주문 상세에서 리뷰를 쓸 수 있어요. 키와 몸무게, 핏을 함께 적어 주시면 비슷한 체형의 손님이 고르기 쉬워요. 사진은 다섯 장까지 올릴 수 있어요.",
      },
    ],
    faqs: (
      [
        [
          "제 키에 맞는 기장을 어떻게 고르나요?",
          "상품이나 홈에서 **내 키 설정**을 누르고 키를 적으면 숏, 기본, 롱 중에 하나를 권해 드려요. 평소 입는 바지의 총장과도 비교해 보세요.",
        ],
        [
          "실측은 어떻게 쟀나요?",
          "옷을 평평하게 놓고 잰 단면이에요. 재는 자리에 따라 1–2cm 차이가 날 수 있어요.",
        ],
        [
          "언제 도착하나요?",
          "평일 오후 2시 전에 결제하면 그날 보내요. 보통 하루나 이틀 뒤에 도착해요.",
        ],
        [
          "배송비는 얼마인가요?",
          "3,000원이고, 상품 금액이 50,000원 이상이면 무료예요.",
        ],
        [
          "사이즈가 안 맞으면 바꿀 수 있나요?",
          "받은 날부터 7일 안에 이메일로 알려 주세요. 자세한 방법은 [공지](/notices)의 교환과 반품 접수에 적어 두었어요.",
        ],
        [
          "쿠폰을 여러 장 쓸 수 있나요?",
          "주문 한 건에 한 장만 쓸 수 있어요. 주문서에서 가장 많이 깎이는 쿠폰이 먼저 나와요.",
        ],
        [
          "주문을 취소하고 싶어요.",
          "아직 결제하지 않은 주문은 주문 상세에서 바로 취소할 수 있어요. 결제한 주문은 이메일로 알려 주세요.",
        ],
        [
          "리뷰는 어디서 쓰나요?",
          "옷을 보낸 뒤부터 **마이 > 주문 내역**의 주문 상세에서 쓸 수 있어요.",
        ],
      ] as const
    ).map(([question, answer], index) => ({
      id: `faq-${index + 1}`,
      question,
      answer,
      position: index + 1,
      status: "published" as const,
    })),
  };
}
