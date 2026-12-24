"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus } from "lucide-react";
import { formatMoney, type ProductView } from "@/lib/commerce";
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetTitle,
} from "@/lib/components/ui/bottom-sheet";
import { Button } from "@/lib/components/ui/button";
import { toast } from "@/lib/components/ui/toast";
import { shopText as t } from "@/lib/ui-text";
import { SaveButton } from "@/services/app/_components/product-card";
import { HeightPicker } from "@/services/app/_components/shop-tools";
import {
  heightRanges,
  lengths,
  suggested,
  useBag,
  useShop,
} from "@/services/app/state/shop";

const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL"];

export function Purchase({
  product,
  mobile,
  color,
  onColor,
}: {
  product: ProductView;
  mobile: boolean;
  color: string | undefined;
  onColor(color: string): void;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const { height } = useShop();
  const { busy, add } = useBag();
  const fields = [
    ...new Set(product.skus.flatMap((sku) => sku.options.map((o) => o.name))),
  ];
  const onSale = product.skus.filter((sku) => sku.active && sku.available > 0);
  const recommended = height ? suggested(product, height) : undefined;
  const valuesOf = (field: string) =>
    [
      ...new Set(
        product.skus.flatMap((sku) =>
          sku.options.filter((o) => o.name === field).map((o) => o.value),
        ),
      ),
    ].sort((a, b) => SIZE_ORDER.indexOf(a) - SIZE_ORDER.indexOf(b));

  const selection: Record<string, string> = { ...chosen };
  if (color && fields.includes("색상")) selection["색상"] = color;
  if (recommended) selection["기장"] ??= recommended;
  for (const field of fields) {
    const values = valuesOf(field);
    if (values.length === 1) selection[field] = values[0];
  }
  const sku = onSale.find((item) =>
    item.options.every((option) => selection[option.name] === option.value),
  );
  const complete = fields.every((field) => selection[field]);

  /** 앞에서 고른 옵션과 함께 살 수 있는 값인지. */
  function buyable(field: string, value: string) {
    const before = fields.slice(0, fields.indexOf(field));
    return onSale.some((item) =>
      item.options.every((option) =>
        option.name === field
          ? option.value === value
          : !before.includes(option.name) ||
            !selection[option.name] ||
            selection[option.name] === option.value,
      ),
    );
  }
  function choose(field: string, value: string) {
    setQuantity(1);
    if (field === "색상") onColor(value);
    setChosen({ ...chosen, [field]: value });
  }
  async function submit(buy: boolean) {
    if (!sku) return;
    if (!(await add(product, sku, quantity))) {
      toast.error("장바구니에 담긴 수량과 재고를 확인해 주세요.");
      return;
    }
    setOpen(false);
    if (buy) router.push("/cart");
    else
      toast.success("장바구니에 담았어요", {
        action: { label: "보기", onClick: () => router.push("/cart") },
      });
  }

  const options = (
    <div className="lk-options">
      {fields.map((field) => (
        <fieldset key={field} disabled={busy}>
          <legend>
            {field}
            {field === "색상" && selection[field] && (
              <span>{selection[field]}</span>
            )}
            {field === "기장" && recommended && (
              <span>
                {height}cm 추천 {recommended}
              </span>
            )}
          </legend>
          <div data-field={field}>
            {valuesOf(field).map((value, index) => {
              const swatch =
                field === "색상"
                  ? product.detail.colors.find((item) => item.name === value)
                  : undefined;
              return (
                <Button
                  key={value}
                  variant="plain"
                  size="none"
                  className={swatch ? "lk-swatch" : undefined}
                  aria-label={swatch ? value : undefined}
                  aria-pressed={selection[field] === value}
                  disabled={!buyable(field, value)}
                  onClick={() => choose(field, value)}
                >
                  {swatch ? (
                    <i style={{ background: swatch.hex }} />
                  ) : (
                    <span>
                      {value}
                      {field === "기장" && valuesOf(field).length === 3 && (
                        <small>{heightRanges[index]}</small>
                      )}
                    </span>
                  )}
                </Button>
              );
            })}
          </div>
        </fieldset>
      ))}
      {sku ? (
        <div className="lk-total">
          <div className="lk-step">
            <Button
              variant="plain"
              size="none"
              aria-label="수량 줄이기"
              disabled={quantity <= 1}
              onClick={() => setQuantity(quantity - 1)}
            >
              <Minus />
            </Button>
            {quantity}
            <Button
              variant="plain"
              size="none"
              aria-label="수량 늘리기"
              disabled={quantity >= Math.min(99, sku.available)}
              onClick={() => setQuantity(quantity + 1)}
            >
              <Plus />
            </Button>
          </div>
          <strong>{formatMoney(quantity * sku.price)}</strong>
        </div>
      ) : (
        <p>{complete ? "품절된 옵션이에요." : "옵션을 선택해 주세요."}</p>
      )}
      <div className="lk-purchase">
        <SaveButton id={product.id} />
        <Button
          variant="plain"
          size="none"
          className="lk-outline"
          disabled={busy || !sku}
          onClick={() => void submit(false)}
        >
          {t.add}
        </Button>
        <Button
          variant="plain"
          size="none"
          className="lk-primary"
          disabled={busy || !sku}
          onClick={() => void submit(true)}
        >
          담고 주문하기
        </Button>
      </div>
    </div>
  );
  const hasLengths = lengths(product).length > 1;
  if (!mobile)
    return (
      <div className="lk-desktop lk-buy">
        {hasLengths && <HeightPicker />}
        {options}
      </div>
    );
  return (
    <>
      <div className="shop-buy-bar">
        <SaveButton id={product.id} />
        <Button
          variant="plain"
          size="none"
          className="lk-primary"
          disabled={!onSale.length}
          onClick={() => setOpen(true)}
        >
          {onSale.length ? t.buy : "품절"}
        </Button>
      </div>
      <BottomSheet open={open} onOpenChange={setOpen}>
        <BottomSheetContent
          showCloseButton
          aria-describedby={undefined}
          className="lk-solid"
        >
          <div className="lk-sheet min-h-0 overflow-y-auto px-5 pb-6">
            <BottomSheetTitle>{product.name}</BottomSheetTitle>
            {hasLengths && <HeightPicker />}
            {options}
          </div>
        </BottomSheetContent>
      </BottomSheet>
    </>
  );
}
