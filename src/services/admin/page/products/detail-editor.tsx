"use client";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { Input } from "@/lib/components/ui/input";
import { Textarea } from "@/lib/components/ui/textarea";
import { TextField } from "@/lib/components/ui/text-field";
import type { ProductDetail, ProductInput } from "@/lib/commerce";
import { ImageField } from "@/services/admin/_components";

type Sizes = ProductDetail["sizes"];
const sizesToText = ({ columns, rows }: Sizes) =>
  [columns, ...rows]
    .filter((row) => row.length)
    .map((row) => row.join(", "))
    .join("\n");
/** 엑셀에서 붙여 넣은 탭과 직접 적은 쉼표를 함께 받는다. */
const textToSizes = (text: string): Sizes => {
  const [columns = [], ...rows] = text
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => line.split(/[\t,]/).map((cell) => cell.trim()));
  return { columns, rows };
};

/** 상세페이지 본문: 색상, 큰 사진과 글, 키별 비교 사진, 실측표, 상품 정보. */
export function DetailEditor({
  draft,
  onChange,
}: {
  draft: ProductInput;
  onChange(draft: ProductInput): void;
}) {
  const { detail } = draft;
  const [sizes, setSizes] = useState(() => sizesToText(detail.sizes));
  const update = (patch: Partial<ProductDetail>) =>
    onChange({ ...draft, detail: { ...detail, ...patch } });
  const replace = <T,>(items: T[], index: number, patch: Partial<T>) =>
    items.map((item, i) => (i === index ? { ...item, ...patch } : item));
  const without = <T,>(items: T[], index: number) =>
    items.filter((_, i) => i !== index);

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h3 className="text-title-md">큰 사진과 글</h3>
        {detail.scenes.map((scene, index) => (
          <div key={scene.image.url} className="flex gap-4">
            <img
              src={scene.image.thumb ?? scene.image.url}
              width={scene.image.width}
              height={scene.image.height}
              alt=""
              className="h-28 w-auto rounded-control"
            />
            <div className="flex-1 space-y-2">
              <Input
                aria-label={`사진 ${index + 1} 제목`}
                placeholder="제목"
                maxLength={60}
                value={scene.title}
                onChange={(event) =>
                  update({
                    scenes: replace(detail.scenes, index, {
                      title: event.target.value,
                    }),
                  })
                }
              />
              <Textarea
                aria-label={`사진 ${index + 1} 글`}
                placeholder="한두 문장"
                rows={2}
                maxLength={300}
                value={scene.text}
                onChange={(event) =>
                  update({
                    scenes: replace(detail.scenes, index, {
                      text: event.target.value,
                    }),
                  })
                }
              />
            </div>
            <RemoveButton
              label={`사진 ${index + 1} 제거`}
              onClick={() => update({ scenes: without(detail.scenes, index) })}
            />
          </div>
        ))}
        <ImageField
          label="사진 추가"
          helperText="위에서부터 순서대로 나옵니다. 최대 8장입니다."
          disabled={detail.scenes.length >= 8}
          onImage={(image) =>
            update({
              scenes: [...detail.scenes, { image, title: "", text: "" }],
            })
          }
        />
      </section>

      <section className="space-y-3">
        <h3 className="text-title-md">색상</h3>
        {detail.colors.map((color, index) => (
          <div key={index} className="flex flex-wrap items-center gap-2">
            <Input
              bare
              type="color"
              aria-label={`색상 ${index + 1} 견본색`}
              className="size-9 cursor-pointer rounded-control"
              value={color.hex}
              onChange={(event) =>
                update({
                  colors: replace(detail.colors, index, {
                    hex: event.target.value,
                  }),
                })
              }
            />
            <Input
              aria-label={`색상 ${index + 1} 이름`}
              placeholder="SKU 색상 값과 같은 이름"
              className="max-w-56"
              value={color.name}
              onChange={(event) =>
                update({
                  colors: replace(detail.colors, index, {
                    name: event.target.value,
                  }),
                })
              }
            />
            {draft.images.map((image, photo) => (
              <Button
                key={image.url}
                type="button"
                variant="plain"
                size="none"
                aria-label={`${color.name || "이 색상"}에 상품 사진 ${photo + 1} 연결`}
                aria-pressed={color.image === image.url}
                className="rounded-control border-2 border-transparent opacity-50 aria-pressed:border-primary aria-pressed:opacity-100"
                onClick={() =>
                  update({
                    colors: replace(detail.colors, index, { image: image.url }),
                  })
                }
              >
                <img
                  src={image.thumb ?? image.url}
                  alt=""
                  className="size-10 rounded-control object-cover"
                />
              </Button>
            ))}
            <RemoveButton
              label={`색상 ${index + 1} 제거`}
              onClick={() => update({ colors: without(detail.colors, index) })}
            />
          </div>
        ))}
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={detail.colors.length >= 10}
          onClick={() =>
            update({
              colors: [...detail.colors, { name: "", hex: "#222222" }],
            })
          }
        >
          색상 추가
        </Button>
      </section>

      <section className="space-y-3">
        <h3 className="text-title-md">키별 기장 비교</h3>
        {detail.heights && (
          <div className="flex items-start gap-4">
            <img
              src={detail.heights.image.url}
              width={detail.heights.image.width}
              height={detail.heights.image.height}
              alt=""
              className="h-28 w-auto rounded-control"
            />
            <RemoveButton
              label="비교 사진 제거"
              onClick={() => update({ heights: null })}
            />
          </div>
        )}
        <ImageField
          label={detail.heights ? "사진 바꾸기" : "사진 추가"}
          helperText="키가 다른 세 사람이 나란히 선 가로 사진입니다. 기장 옵션이 3개일 때 나옵니다."
          onImage={(image) => update({ heights: { image } })}
        />
      </section>

      <TextField
        label="실측 사이즈"
        helperText="첫 줄은 항목 이름, 다음 줄부터 사이즈별 숫자입니다. 엑셀 표를 붙여 넣어도 됩니다."
      >
        <Textarea
          rows={5}
          placeholder={"사이즈, 허리, 밑단\nM, 38, 22"}
          value={sizes}
          onChange={(event) => {
            setSizes(event.target.value);
            update({ sizes: textToSizes(event.target.value) });
          }}
        />
      </TextField>

      <section className="space-y-3">
        <h3 className="text-title-md">상품 정보</h3>
        {detail.facts.map((fact, index) => (
          <div key={index} className="grid grid-cols-[1fr_2fr_auto] gap-3">
            <Input
              aria-label={`정보 ${index + 1} 이름`}
              placeholder="소재"
              maxLength={30}
              value={fact.name}
              onChange={(event) =>
                update({
                  facts: replace(detail.facts, index, {
                    name: event.target.value,
                  }),
                })
              }
            />
            <Input
              aria-label={`정보 ${index + 1} 내용`}
              placeholder="면 100%"
              maxLength={200}
              value={fact.value}
              onChange={(event) =>
                update({
                  facts: replace(detail.facts, index, {
                    value: event.target.value,
                  }),
                })
              }
            />
            <RemoveButton
              label={`정보 ${index + 1} 제거`}
              onClick={() => update({ facts: without(detail.facts, index) })}
            />
          </div>
        ))}
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={detail.facts.length >= 12}
          onClick={() =>
            update({ facts: [...detail.facts, { name: "", value: "" }] })
          }
        >
          정보 추가
        </Button>
      </section>

      <TextField label="맨 아래 안내" helperText="비우면 나오지 않습니다.">
        <Input
          value={detail.notice}
          maxLength={200}
          onChange={(event) => update({ notice: event.target.value })}
        />
      </TextField>
    </div>
  );
}

function RemoveButton({ label, onClick }: { label: string; onClick(): void }) {
  return (
    <Button
      type="button"
      size="icon"
      variant="ghost"
      aria-label={label}
      onClick={onClick}
    >
      <Trash2 />
    </Button>
  );
}
