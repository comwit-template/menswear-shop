"use client";
import type { OrderView } from "@/lib/commerce";
import { useReviews } from "@/services/app/state/reviews";
import { ReviewForm } from "./review-form";

/** 산 상품. 받은 뒤에는 여기서 리뷰를 쓴다. */
export function OrderItems({ order }: { order: OrderView }) {
  const reviews = useReviews((s) => s.order.load(order.id)).data;
  return (
    <ul>
      {order.items.map((item) => {
        const review = reviews.find((entry) => entry.orderItemId === item.id);
        return (
          <li key={item.id} className="lk-row lk-line">
            {item.image && (
              <img
                src={item.image.thumb ?? item.image.url}
                width={item.image.width}
                height={item.image.height}
                alt=""
              />
            )}
            <div>
              <b>{item.name}</b>
              <small>
                {item.optionLabel}, {item.quantity}개
              </small>
              <strong>{item.priceLabel}</strong>
            </div>
            {review && <ReviewForm name={item.name} review={review} />}
          </li>
        );
      })}
    </ul>
  );
}
