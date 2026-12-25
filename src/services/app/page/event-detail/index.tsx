"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { keepPreviousKey } from "@/lib/state";
import {
  ContentBody,
  ContentBodyBones,
} from "@/services/app/_components/content-body";
import { CouponTicket } from "@/services/app/_components/coupon-ticket";
import { useEvents } from "@/services/app/state/events";

export function EventDetailRoute() {
  const { slug } = useParams<{ slug?: string }>();
  return <EventDetail slug={slug} />;
}

export default function EventDetail({ slug }: { slug: string | undefined }) {
  const detail = useEvents((s) => s.detail.suspend(slug ?? keepPreviousKey));
  const event = detail.data;
  if (slug == null && !event && !detail.isSuccess) return null;
  if (!event)
    return (
      <main className="lk-empty">
        <p>찾는 이벤트가 없어요.</p>
        <Link className="lk-outline" href="/events">
          이벤트 보기
        </Link>
      </main>
    );
  const { image, mobileImage } = event;
  return (
    <main className="lk-article" aria-busy={detail.isPartial}>
      <picture className="lk-article-cover">
        {mobileImage && (
          <source
            media="(max-width: 768px)"
            srcSet={mobileImage.url}
            width={mobileImage.width}
            height={mobileImage.height}
          />
        )}
        <img src={image.url} width={image.width} height={image.height} alt="" />
      </picture>
      <header>
        <small>
          {event.phase === "ended"
            ? `끝난 이벤트 · ${event.periodLabel}`
            : event.periodLabel}
        </small>
        <h1>{event.title}</h1>
        {event.summary && <p>{event.summary}</p>}
      </header>
      {event.body ? <ContentBody blocks={event.body} /> : <ContentBodyBones />}
      {event.coupon && <CouponTicket coupon={event.coupon} />}
    </main>
  );
}
