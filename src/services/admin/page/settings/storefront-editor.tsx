"use client";
import { useState } from "react";
import { useStorefront } from "@/services/admin/state/storefront";
import { useMedia } from "@/services/admin/state/media";
import { type StorefrontInput } from "@/lib/storefront";
import { Button } from "@/lib/components/ui/button";
import { Input } from "@/lib/components/ui/input";
import { TextField } from "@/lib/components/ui/text-field";
import { Checkbox } from "@/lib/components/ui/checkbox";
import { Alert } from "@/lib/components/ui/alert";
import {
  AdminPage,
  AdminSection,
  ImageField,
} from "@/services/admin/_components";
import { ProductPicker } from "./product-picker";

/** 상품을 고르는 진열이나 코디. */
type Target = { kind: "collections" | "looks"; index: number };

export function StorefrontEditor() {
  const state = useStorefront((s) => ({
    data: s.data.load(),
    actions: s.actions,
  }));
  if (state.data.isError)
    return (
      <Alert tone="destructive">
        홈 콘텐츠를 불러오지 못했습니다.
        <Button onClick={() => void state.actions.refresh()}>다시 시도</Button>
      </Alert>
    );
  if (!state.data.data) return <p role="status">홈 콘텐츠를 불러오는 중…</p>;
  return (
    <Editor key={JSON.stringify(state.data.data)} initial={state.data.data} />
  );
}
/** 제목을 비우면 사진만 나온다. */
const BANNER_TEXTS = [
  ["eyebrow", "작은 제목", 40],
  ["title", "제목", 40],
  ["text", "설명 한 줄", 80],
  ["action", "버튼 글", 20],
] as const;

function Editor({ initial }: { initial: StorefrontInput }) {
  const [draft, setDraft] = useState(initial);
  const settings = useStorefront((s) => ({
    busy: s.isSaving,
    error: s.error,
    actions: s.actions,
  }));
  const media = useMedia((s) => ({
    busy: s.isSaving,
    error: s.error,
  }));
  const [target, setTarget] = useState<Target | null>(null);
  function updateBanner(
    index: number,
    value: Partial<StorefrontInput["banners"][number]>,
  ) {
    setDraft((old) => ({
      ...old,
      banners: old.banners.map((banner, i) =>
        i === index ? { ...banner, ...value } : banner,
      ),
    }));
  }
  function move(
    kind: "banners" | "collections" | "looks",
    index: number,
    offset: number,
  ) {
    setDraft((old) => {
      const items = [...old[kind]];
      const target = index + offset;
      if (target < 0 || target >= items.length) return old;
      [items[index], items[target]] = [items[target], items[index]];
      return { ...old, [kind]: items } as StorefrontInput;
    });
  }
  return (
    <AdminPage width="4xl">
      <AdminSection title="홈 배너 · 진열 · 코디북">
        <p className="text-body text-soft-foreground">
          위에서부터 노출합니다. 켜진 배너가 홈 첫 지면에 표시되고, 배너가
          없으면 상품이 바로 이어집니다.
        </p>
        <fieldset disabled={settings.busy || media.busy} className="space-y-6">
          <ImageField
            label="배너 이미지 추가"
            helperText="최대 12장. 올린 뒤 설명과 연결 주소를 적고 노출을 켜주세요."
            disabled={draft.banners.length >= 12}
            onImage={(image) =>
              setDraft((old) => ({
                ...old,
                banners: [
                  ...old.banners,
                  { image, alt: "", href: "/products", enabled: false },
                ],
              }))
            }
          />
          {draft.banners.map((banner, index) => (
            <section
              key={banner.image.url + index}
              className="space-y-3 rounded-card border border-border p-4"
            >
              <img
                src={banner.image.url}
                width={banner.image.width}
                height={banner.image.height}
                alt={banner.alt}
                className="max-h-48 w-full object-contain"
              />
              <TextField label={`배너 ${index + 1} 설명`} required>
                <Input
                  value={banner.alt}
                  onChange={(event) =>
                    updateBanner(index, { alt: event.target.value })
                  }
                />
              </TextField>
              <div className="grid gap-3 sm:grid-cols-2">
                {BANNER_TEXTS.map(([key, label, maxLength]) => (
                  <TextField key={key} label={label}>
                    <Input
                      value={banner[key] ?? ""}
                      maxLength={maxLength}
                      onChange={(event) =>
                        updateBanner(index, { [key]: event.target.value })
                      }
                    />
                  </TextField>
                ))}
              </div>
              <TextField label="연결 주소" required>
                <Input
                  value={banner.href}
                  onChange={(event) =>
                    updateBanner(index, { href: event.target.value })
                  }
                />
              </TextField>
              <label className="flex items-center gap-2">
                <Checkbox
                  checked={banner.enabled}
                  onCheckedChange={(enabled) =>
                    updateBanner(index, { enabled: enabled === true })
                  }
                />
                홈에 노출
              </label>
              <div className="flex gap-2">
                <Button
                  disabled={index === 0}
                  onClick={() => move("banners", index, -1)}
                >
                  위로
                </Button>
                <Button
                  disabled={index === draft.banners.length - 1}
                  onClick={() => move("banners", index, 1)}
                >
                  아래로
                </Button>
                <Button
                  variant="outline"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      banners: draft.banners.filter((_, i) => i !== index),
                    })
                  }
                >
                  삭제
                </Button>
              </div>
            </section>
          ))}
          <Button
            variant="outline"
            disabled={draft.collections.length >= 8}
            onClick={() => {
              setTarget({
                kind: "collections",
                index: draft.collections.length,
              });
              setDraft({
                ...draft,
                collections: [
                  ...draft.collections,
                  { title: "", productIds: [] },
                ],
              });
            }}
          >
            상품 진열 추가
          </Button>
          {draft.collections.map((collection, index) => (
            <section
              key={index}
              className="space-y-3 rounded-card border border-border p-4"
            >
              <TextField label={`진열 ${index + 1} 제목`} required>
                <Input
                  value={collection.title}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      collections: draft.collections.map((item, i) =>
                        i === index
                          ? { ...item, title: event.target.value }
                          : item,
                      ),
                    })
                  }
                />
              </TextField>
              <p>{collection.productIds.length}개 선택 · 선택한 순서로 노출</p>
              <div className="flex flex-wrap gap-2">
                <Button
                  aria-pressed={
                    target?.kind === "collections" && target.index === index
                  }
                  onClick={() => setTarget({ kind: "collections", index })}
                >
                  상품 선택
                </Button>
                <Button
                  disabled={index === 0}
                  onClick={() => {
                    move("collections", index, -1);
                    setTarget(null);
                  }}
                >
                  위로
                </Button>
                <Button
                  disabled={index === draft.collections.length - 1}
                  onClick={() => {
                    move("collections", index, 1);
                    setTarget(null);
                  }}
                >
                  아래로
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setDraft({
                      ...draft,
                      collections: draft.collections.filter(
                        (_, i) => i !== index,
                      ),
                    });
                    setTarget(null);
                  }}
                >
                  삭제
                </Button>
                <Button
                  variant="outline"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      collections: draft.collections.map((item, i) =>
                        i === index ? { ...item, productIds: [] } : item,
                      ),
                    })
                  }
                >
                  선택 초기화
                </Button>
              </div>
            </section>
          ))}
          <ImageField
            label="코디 사진 추가"
            helperText="코디북과 상품 상세의 코디 제안에 나옵니다. 최대 24장."
            disabled={draft.looks.length >= 24}
            onImage={(image) =>
              setDraft((old) => ({
                ...old,
                looks: [...old.looks, { title: "", image, productIds: [] }],
              }))
            }
          />
          {draft.looks.map((look, index) => (
            <section
              key={look.image.url + index}
              className="space-y-3 rounded-card border border-border p-4"
            >
              <img
                src={look.image.url}
                width={look.image.width}
                height={look.image.height}
                alt={look.title}
                className="max-h-48 w-full object-contain"
              />
              <TextField label={`코디 ${index + 1} 이름`} required>
                <Input
                  value={look.title}
                  maxLength={40}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      looks: draft.looks.map((item, i) =>
                        i === index
                          ? { ...item, title: event.target.value }
                          : item,
                      ),
                    })
                  }
                />
              </TextField>
              <p>{look.productIds.length}개 선택</p>
              <div className="flex flex-wrap gap-2">
                <Button
                  aria-pressed={
                    target?.kind === "looks" && target.index === index
                  }
                  onClick={() => setTarget({ kind: "looks", index })}
                >
                  상품 선택
                </Button>
                <Button
                  disabled={index === 0}
                  onClick={() => {
                    move("looks", index, -1);
                    setTarget(null);
                  }}
                >
                  위로
                </Button>
                <Button
                  disabled={index === draft.looks.length - 1}
                  onClick={() => {
                    move("looks", index, 1);
                    setTarget(null);
                  }}
                >
                  아래로
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setDraft({
                      ...draft,
                      looks: draft.looks.filter((_, i) => i !== index),
                    });
                    setTarget(null);
                  }}
                >
                  삭제
                </Button>
              </div>
            </section>
          ))}
          {target && draft[target.kind][target.index] && (
            <ProductPicker
              title={
                draft[target.kind][target.index].title ||
                (target.kind === "looks" ? "새 코디" : "새 진열")
              }
              limit={target.kind === "looks" ? 8 : 24}
              selected={draft[target.kind][target.index].productIds}
              onChange={(productIds) =>
                setDraft({
                  ...draft,
                  [target.kind]: draft[target.kind].map((item, i) =>
                    i === target.index ? { ...item, productIds } : item,
                  ),
                })
              }
            />
          )}
          <Button onClick={() => void settings.actions.save(draft)}>
            홈 콘텐츠 저장
          </Button>
        </fieldset>
        {settings.busy || media.busy ? <p role="status">저장 중…</p> : null}
        {settings.error || media.error ? (
          <Alert tone="destructive">{settings.error || media.error}</Alert>
        ) : null}
      </AdminSection>
    </AdminPage>
  );
}
