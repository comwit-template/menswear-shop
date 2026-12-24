"use client";
import Link from "next/link";
import type { CategoryView } from "@/lib/commerce";

/** `public/lowkey/{주소}.webp` 가 있는 카테고리. 새로 만든 카테고리는 이름 첫 글자로 나온다. */
const PICTURED = [
  "outer",
  "knit",
  "shirt",
  "hood",
  "pants",
  "denim",
  "shoes",
  "bag",
];

export function CategoryNav({ categories }: { categories: CategoryView[] }) {
  return (
    <nav className="lk-categories" aria-label="상품 카테고리">
      {categories.map(({ id, slug, name }) => (
        <Link key={id} href={"/products?category=" + slug}>
          <div>
            {PICTURED.includes(slug) ? (
              <img
                src={`/lowkey/${slug}.webp`}
                alt=""
                width={437}
                height={437}
              />
            ) : (
              <b>{name.slice(0, 1)}</b>
            )}
          </div>
          {name}
        </Link>
      ))}
    </nav>
  );
}
