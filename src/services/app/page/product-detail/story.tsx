"use client";
import { Suspense } from "react";
import type { ProductView } from "@/lib/commerce";
import { Recover } from "@/lib/components/recover";
import { LookArticle } from "@/services/app/_components/look-article";
import { HeightPicker } from "@/services/app/_components/shop-tools";
import { useCatalog } from "@/services/app/state/catalog";
import { Reviews } from "./reviews";
import {
  heightRange,
  heightRanges,
  lengths,
  useShop,
} from "@/services/app/state/shop";

/** 구매 정보 아래로 이어지는 상세페이지. 첫 사진, 기장 비교, 나머지 사진, 치수, 코디 순서다. */
export function Story({ product }: { product: ProductView }) {
  const [first, ...rest] = product.detail.scenes;
  return (
    <div className="lk-story">
      {first && <Scene scene={first} />}
      <Heights product={product} />
      {rest.map((scene, index) => (
        <Scene key={scene.image.url} scene={scene} flip={index % 2 === 0} />
      ))}
      <Sizes product={product} />
      <Recover>
        <Suspense>
          <WornWith id={product.id} />
        </Suspense>
      </Recover>
      <Reviews productId={product.id} />
      {product.detail.notice && (
        <p className="lk-notice lk-wrap">{product.detail.notice}</p>
      )}
    </div>
  );
}

function Scene({
  scene: { image, title, text },
  flip,
}: {
  scene: ProductView["detail"]["scenes"][number];
  flip?: boolean;
}) {
  return (
    <section className="lk-scene lk-wrap" data-flip={flip || undefined}>
      <img
        src={image.url}
        width={image.width}
        height={image.height}
        alt={title}
        loading="lazy"
      />
      {(title || text) && (
        <div>
          {title && <h2>{title}</h2>}
          {text && <p>{text}</p>}
        </div>
      )}
    </section>
  );
}

function Heights({ product }: { product: ProductView }) {
  const { height } = useShop();
  const options = lengths(product);
  const photo = product.detail.heights?.image;
  if (!photo || options.length !== 3) return null;
  const mine = height ? heightRange(height) : -1;
  return (
    <section className="lk-heights lk-wrap">
      <div className="lk-section">
        <h2>
          키가 달라도
          <br />
          밑단은 같은 자리에
        </h2>
        <HeightPicker />
      </div>
      <img
        src={photo.url}
        width={photo.width}
        height={photo.height}
        alt="키가 다른 세 사람이 같은 바지를 각자의 기장으로 입은 모습"
        loading="lazy"
      />
      <ol>
        {options.map((length, index) => (
          <li key={length} aria-current={index === mine || undefined}>
            <b>{length}</b>
            {heightRanges[index]}
          </li>
        ))}
      </ol>
    </section>
  );
}

function Sizes({ product }: { product: ProductView }) {
  const { sizes, facts } = product.detail;
  if (!sizes.rows.length && !facts.length) return null;
  return (
    <section className="lk-sizes lk-wrap">
      {sizes.rows.length > 0 && (
        <div>
          <h2>실측 사이즈</h2>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  {sizes.columns.map((name) => (
                    <th key={name} scope="col">
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sizes.rows.map(([name, ...values]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    {values.map((value, index) => (
                      <td key={index}>{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            단위 cm, 옷을 평평하게 놓고 잰 단면이에요. 잘 맞는 옷과 비교해
            보세요.
          </p>
        </div>
      )}
      {facts.length > 0 && (
        <dl>
          {facts.map(({ name, value }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

/** 이 상품이 들어간 코디북 코디. */
function WornWith({ id }: { id: string }) {
  const home = useCatalog((s) => s.home.suspend()).data;
  const looks = (home?.looks ?? [])
    .filter((look) => look.products.some((product) => product.id === id))
    .slice(0, 2);
  if (!looks.length) return null;
  return (
    <section className="lk-worn lk-wrap">
      <h2>이렇게 입어보세요</h2>
      <div data-count={looks.length}>
        {looks.map((look, index) => (
          <LookArticle key={look.title + index} look={look} hideId={id} />
        ))}
      </div>
    </section>
  );
}
