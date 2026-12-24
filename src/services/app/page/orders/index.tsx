"use client";
import Link from "next/link";
import { Pager } from "@/lib/components/ui/pager";
import { sampleShop } from "@/lib/shop-mode";
import { useOrders } from "@/services/app/state/orders";
import { useUser } from "@/services/app/state/user";
import { SampleOrders } from "./sample-orders";
export { SampleOrders } from "./sample-orders";

export default function Orders() {
  const member = useUser((s) => s.me.data);
  if (sampleShop) return <SampleOrders />;
  return (
    <main className="lk-panel">
      <h1>주문 내역</h1>
      {member ? (
        <MemberOrders />
      ) : (
        <Link href="/login" className="lk-primary">
          로그인하고 확인하기
        </Link>
      )}
    </main>
  );
}

function MemberOrders() {
  const state = useOrders((s) => ({
    list: s.list.load({
      filter: s.filter,
      pageable: { page: s.page, limit: 20 },
    }),
    actions: s.actions,
  }));
  if (state.list.isError) return <p role="alert">주문을 불러오지 못했어요.</p>;
  if (state.list.isLoading) return <p role="status">불러오는 중…</p>;
  const { items, page, totalPages } = state.list.data;
  if (!items.length) return <p>아직 주문한 상품이 없어요.</p>;
  return (
    <>
      <div>
        {items.map((order) => (
          <Link
            key={order.id}
            className="lk-row"
            href={"/account/orders/" + order.id}
          >
            <span>
              {order.displayNumber ?? order.number}
              <small>
                {order.createdLabel} · {order.statusLabel}
              </small>
            </span>
            <b>{order.totalLabel}</b>
          </Link>
        ))}
      </div>
      <Pager
        page={page}
        totalPages={totalPages}
        onChange={(next) => state.actions.setPage(next)}
      />
    </>
  );
}
