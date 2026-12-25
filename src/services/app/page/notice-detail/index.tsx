"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { MarkdownViewer } from "@/lib/components/ui/markdown-viewer";
import { keepPreviousKey } from "@/lib/state";
import { useNotices } from "@/services/app/state/notices";

export function NoticeDetailRoute() {
  const { id } = useParams<{ id?: string }>();
  return <NoticeDetail id={id} />;
}

export default function NoticeDetail({ id }: { id: string | undefined }) {
  const detail = useNotices((s) => s.detail.suspend(id ?? keepPreviousKey));
  const notice = detail.data;
  if (id == null && !notice && !detail.isSuccess) return null;
  if (!notice)
    return (
      <main className="lk-empty">
        <p>찾는 공지가 없어요.</p>
        <Link className="lk-outline" href="/notices">
          공지 보기
        </Link>
      </main>
    );
  return (
    <main className="lk-panel" aria-busy={detail.isPartial}>
      <div>
        <h1>{notice.title}</h1>
        <p>{notice.dateLabel}</p>
      </div>
      <MarkdownViewer value={notice.content} className="lk-prose" />
    </main>
  );
}
