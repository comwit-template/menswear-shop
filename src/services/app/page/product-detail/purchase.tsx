"use client";
import { useState } from "react";
import type { ProductView } from "@/lib/commerce";
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetTitle,
} from "@/lib/components/ui/bottom-sheet";
import { Button } from "@/lib/components/ui/button";
import { shopText as t } from "@/lib/ui-text";
import { SaveButton } from "@/services/app/_components/product-card";
import { PurchaseOptions } from "@/services/app/_components/purchase-options";
import { HeightPicker } from "@/services/app/_components/shop-tools";
import { lengths } from "@/services/app/state/shop";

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
  const [open, setOpen] = useState(false);
  const onSale = product.skus.some((sku) => sku.active && sku.available > 0);
  const options = (
    <PurchaseOptions
      product={product}
      color={color}
      onColor={onColor}
      onDone={() => setOpen(false)}
    />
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
          disabled={!onSale}
          onClick={() => setOpen(true)}
        >
          {onSale ? t.buy : "품절"}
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
