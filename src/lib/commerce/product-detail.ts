import { z } from "zod";

const image = z.object({
  url: z.string().url(),
  width: z.number().int().positive().max(10000),
  height: z.number().int().positive().max(10000),
  thumb: z.string().url().optional(),
});
const cell = z.string().trim().max(20);

/** 상품 상세페이지의 본문. 상품마다 `products.detail` 에 JSON 으로 저장하고 관리자에서 고친다. */
export const productDetailSchema = z.object({
  /** 소재, 핏, 세탁처럼 이름과 값으로 적는 정보. */
  facts: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(30),
        value: z.string().trim().min(1).max(200),
      }),
    )
    .max(12)
    .default([]),
  /** `색상` 옵션 값과 같은 이름을 쓴다. `image` 는 이 상품 사진 중 하나의 주소이며, 색상을 고르면 그 사진이 나온다. */
  colors: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(60),
        hex: z.string().regex(/^#[0-9a-f]{6}$/i),
        image: z.string().optional(),
      }),
    )
    .max(10)
    .default([]),
  /** 큰 사진과 짧은 글. 위에서부터 이어진다. */
  scenes: z
    .array(
      z.object({
        image,
        title: z.string().trim().max(60).default(""),
        text: z.string().trim().max(300).default(""),
      }),
    )
    .max(8)
    .default([]),
  /** 키 세 구간의 사람이 같은 바지를 입은 가로 사진. `기장` 옵션이 3개인 상품에서 기장 이름과 함께 나온다. */
  heights: z.object({ image }).nullable().default(null),
  sizes: z
    .object({
      columns: z.array(cell).max(8),
      rows: z.array(z.array(cell).max(8)).max(12),
    })
    .default({ columns: [], rows: [] }),
  notice: z.string().trim().max(200).default(""),
});
export type ProductDetail = z.infer<typeof productDetailSchema>;
export const emptyProductDetail = (): ProductDetail =>
  productDetailSchema.parse({});

/** 상세페이지에만 쓰는 사진. 저장할 때 업로드한 파일인지 확인한다. */
export const detailImages = (detail: ProductDetail) => [
  ...detail.scenes.map((scene) => scene.image),
  ...(detail.heights ? [detail.heights.image] : []),
];
