"use client";
import { useState } from "react";
import { useMobile } from "@comwit/ui";
import type { ProductView } from "@/lib/commerce";
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetTitle,
} from "@/lib/components/ui/bottom-sheet";
import { Button } from "@/lib/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/lib/components/ui/dialog";
import { lengths } from "@/services/app/state/shop";
import { ProductCard } from "./product-card";
import { PurchaseOptions } from "./purchase-options";
import { HeightPicker } from "./shop-tools";

/** 보던 글을 떠나지 않고 옵션을 골라 담는 창. */
function QuickAdd({ product }: { product: ProductView }) {
  const { isMobile } = useMobile();
  const [open, setOpen] = useState(false);
  const [color, setColor] = useState(product.detail.colors[0]?.name);
  const onSale = product.skus.some((sku) => sku.active && sku.available > 0);
  const options = (
    <>
      {lengths(product).length > 1 && <HeightPicker />}
      <PurchaseOptions
        product={product}
        color={color}
        onColor={setColor}
        onDone={() => setOpen(false)}
      />
    </>
  );
  return (
    <>
      <Button
        variant="plain"
        size="none"
        className="lk-add"
        aria-label={`${product.name} 담기`}
        disabled={!onSale}
        onClick={() => setOpen(true)}
      >
        {onSale ? "담기" : "품절"}
      </Button>
      {isMobile ? (
        <BottomSheet open={open} onOpenChange={setOpen}>
          <BottomSheetContent
            showCloseButton
            aria-describedby={undefined}
            className="lk-solid"
          >
            <div className="lk-sheet min-h-0 overflow-y-auto px-5 pb-6">
              <BottomSheetTitle>{product.name}</BottomSheetTitle>
              {options}
            </div>
          </BottomSheetContent>
        </BottomSheet>
      ) : (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent aria-describedby={undefined} className="lk-solid">
            <DialogTitle>{product.name}</DialogTitle>
            <div className="lk-sheet">{options}</div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}

/** 글 속 상품. 그 자리에서 담는다. */
export function AddableGrid({ products }: { products: ProductView[] }) {
  return (
    <ul className="lk-grid" data-count={products.length}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
          <QuickAdd product={product} />
        </li>
      ))}
    </ul>
  );
}
