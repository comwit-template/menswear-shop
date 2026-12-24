/** 가게 이름과 정보. 화면 제목, 앱 이름, 공유 문구, 하단 정보가 모두 여기서 나온다. 판매를 시작하기 전에 실제 정보로 바꾼다. */
export const shopInfo = {
  name: "로우키",
  /** 로고와 앱 이름, 탭 제목에 쓰는 영어 이름. 없으면 비운다. 비우면 위 이름을 쓴다. */
  englishName: "LOWKEY",
  /** 검색 결과와 공유 미리보기에 나오는 한 문장. */
  description:
    "160–170cm 남성을 위한 옷 가게. 숏·기본·롱 기장의 데님과 슬랙스, 짧은 아우터부터 코디북까지 내 키에 맞춰 골라보세요.",
  company: "로우키",
  owner: "홍길동",
  businessNumber: "000-00-00000",
  mailOrderNumber: "0000-지역-0000",
  address: "가게 주소",
  /** 하단에 나온다. 비우면 나오지 않는다. */
  hours: "평일 10:00 – 17:00",
  phone: "00-0000-0000",
  email: "hello@example.com",
} as const;

export const brandName = shopInfo.englishName || shopInfo.name;
