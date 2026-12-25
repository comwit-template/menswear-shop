"use client";
import { Input } from "@/lib/components/ui/input";
import { TextField } from "@/lib/components/ui/text-field";
import type { StorefrontDocument } from "@/lib/storefront";
import { AdminSection, ImageField } from "@/services/admin/_components";
import { ProductPicker } from "@/services/admin/_components/content";
import { ItemActions, replaceAt } from "./item-actions";

type Looks = StorefrontDocument["looks"];

/** 코디북. 홈에서는 첫 상품 진열 바로 아래에 배너로 나온다. */
export function LooksEditor({
  looks,
  onChange,
}: {
  looks: Looks;
  onChange(looks: Looks): void;
}) {
  return (
    <AdminSection
      title="코디북"
      description="코디북 화면, 홈의 첫 진열 아래 배너, 상품 상세의 코디 제안에 나옵니다."
    >
      {looks.map((look, index) => {
        const name = `코디 ${index + 1}`;
        const update = (change: Partial<Looks[number]>) =>
          onChange(replaceAt(looks, index, change));
        return (
          <section
            key={look.image.url + index}
            aria-label={name}
            className="space-y-3 rounded-card border border-border p-4"
          >
            <div className="flex items-start gap-3">
              <img
                src={look.image.thumb ?? look.image.url}
                width={look.image.width}
                height={look.image.height}
                alt={look.title}
                className="h-24 w-auto max-w-44 rounded-control object-cover"
              />
              <ItemActions
                name={name}
                items={looks}
                index={index}
                onChange={onChange}
              />
            </div>
            <TextField label="코디 이름" required>
              <Input
                value={look.title}
                maxLength={40}
                onChange={(event) => update({ title: event.target.value })}
              />
            </TextField>
            <ProductPicker
              label="입은 상품"
              limit={8}
              selected={look.productIds}
              onChange={(productIds) => update({ productIds })}
            />
          </section>
        );
      })}
      <ImageField
        label="코디 추가"
        helperText="최대 24장입니다."
        disabled={looks.length >= 24}
        onImage={(image) =>
          onChange([...looks, { title: "", image, productIds: [] }])
        }
      />
    </AdminSection>
  );
}
