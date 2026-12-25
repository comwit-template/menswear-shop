"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { keepPreviousKey } from "@/lib/state";
import {
  ContentBody,
  ContentBodyBones,
} from "@/services/app/_components/content-body";
import { useArticles } from "@/services/app/state/articles";

export function ArticleDetailRoute() {
  const { slug } = useParams<{ slug?: string }>();
  return <ArticleDetail slug={slug} />;
}

export default function ArticleDetail({ slug }: { slug: string | undefined }) {
  const detail = useArticles((s) => s.detail.suspend(slug ?? keepPreviousKey));
  const article = detail.data;
  if (slug == null && !article && !detail.isSuccess) return null;
  if (!article)
    return (
      <main className="lk-empty">
        <p>찾는 글이 없어요.</p>
        <Link className="lk-outline" href="/magazine">
          매거진 보기
        </Link>
      </main>
    );
  return (
    <main className="lk-article" data-read aria-busy={detail.isPartial}>
      <header>
        <small>{article.dateLabel}</small>
        <h1>{article.title}</h1>
        {article.summary && <p>{article.summary}</p>}
      </header>
      <div className="lk-article-cover">
        <img
          src={article.image.url}
          width={article.image.width}
          height={article.image.height}
          alt=""
        />
      </div>
      {article.body ? (
        <ContentBody blocks={article.body} />
      ) : (
        <ContentBodyBones />
      )}
    </main>
  );
}
