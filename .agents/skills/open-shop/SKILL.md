---
name: open-shop
description: Turn the sample shop into the owner's own shop. Fits the name, logo, colors, copy, products, sizes, contact details, tab titles and share image to the business, connects database and storage, copies the products, detail pages, photos, stock, banners and lookbook into them, prepares the admin and switches the site to live data. Use when the user sends the setup message with their business details, asks to fit the site to their shop, connect a database or storage, edit products in the admin, start selling, take real orders or logins, or asks why the admin is empty or an order was not received.
---

# Open the shop

The tables, migrations and admin already exist; only the database and storage are
not connected. What visitors see now is a sample from `src/lib/sample-shop`, and
their cart and orders stay in their own browser. This skill makes that sample the
owner's shop, then moves it into the database so the owner edits it in the admin.

Run it from start to finish.

- The setup message with business details, or "우리 가게에 맞게 바꿔 줘": fit the shop first
  (steps 1 to 3), then connect.
- "DB 연동해줘" or "스토리지 연동해줘" alone: start at step 4 with the sample as it is.
  Copying needs both resources, so say in one sentence that you will connect both.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:catalog` succeeds with 0 new products (safe to rerun) |
| Live | `list_envs` has `NEXT_PUBLIC_SHOP_MODE=live` and the last deployment is newer |

## Steps

1. **Check what was given.** Read the message, any attached files and
   `src/lib/shop-info.ts`. Note what is filled in, what is blank and what still says
   로우키, LOWKEY or a placeholder. If the shop is already live, change it in the admin
   instead of the sample files and skip to what is missing.
2. **Ask for the blanks once.** One message with everything you still need: the blank
   lines, legal details for the footer (대표, 사업자등록번호, 통신판매업 번호), measurements and
   material for each product, a logo and photos if they have any, and the admin login ID
   and password (step 9). Do not ask again for what was given. If the owner says to decide or leaves something open,
   keep the sample there and list it at the end. Keep working on what is already known.
3. **Fit the shop to the business.** Change every place in the table below, then open the
   home, `/products`, one product, `/looks`, the cart and the order sheet at 1440px and 390px.
   `grep -rn "로우키\|LOWKEY" src public docs/brand` must find nothing.
4. **Say what will happen.** A database and a public photo storage will be created, the
   shop copied in, and the site switched to the real shop at the end. The setup message or
   a request to connect is the approval for the remaining steps, migration included: go
   on without asking again. When you are the one suggesting it, wait for a yes.
5. **Connect.** Follow `docs/shop-resources.md`: `setup_database`, then
   `setup_storage` with `"public": true`, and run every returned `nextSteps`. Keep
   the existing schema and storage client; do not install a generic scaffold.
6. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
7. **Copy the shop.** Run `pnpm seed:catalog`. It uploads the photos and registers the
   categories, products with their detail pages, options and stock, banners, home sections
   and lookbook, then the coupons, events, magazine, notices and FAQs. It takes a few minutes.
   It never overwrites what the owner edited, a saved home, or brings back what was deleted.
8. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_SHOP_MODE=live`, `APP_URL` and `SITE_URL` (the deployed address in
   `upsert_envs`, see Deploy step 1 in `AGENTS.md`; the local one in `.env`, without
   `SITE_URL`), `SHOP_NAME`, and
   different long random values for `APP_AUTH_SECRET` and `ADMIN_AUTH_SECRET` if
   missing. Keep existing secrets, since changing them signs everyone out. Set the admin
   path with `pnpm admin:path` and register `NEXT_PUBLIC_ADMIN_BASE_PATH` too.
9. **Admin account.** The owner chooses the login ID and password. Follow
   `src/services/admin/.ai.md`; never invent or show them.
10. **Check, then publish.** Locally compare the home, one product and the admin product
   list with what you checked in step 3 (or the sample). Run `pnpm run validate` and
   `pnpm test`, commit, push, publish and open the live site.

## What to change for the business

Use only what the owner gave. Never invent years in business, reviews, awards,
certifications, origins or allergens; leave out what is unknown and list it at the end.

| What | Where |
| --- | --- |
| Name, English name, one-line intro, contact, address, opening hours, business numbers | `src/lib/shop-info.ts`. App name, tab titles, footer and share text follow it. |
| Logo text at the top | `public/lowkey/wordmark.svg`. Replace it with the owner's logo. Without one, draw nothing: in `Wordmark` (`src/services/app/_components/shop-tools.tsx`) show `brandName` as text. |
| Tab titles and search descriptions | `title` in `src/lib/seo/site-config.ts`, `metadata` in `src/app/(app)/(top-level)/products/page.tsx` and `looks/page.tsx` |
| Categories, products, options, prices, measurements | `groups` and `items` in `src/lib/sample-shop/items.ts`. Replace the sample products; do not mix them with real ones. The rows of the measurement table are the sizes. |
| Category pictures | `public/lowkey/{category id}.webp` and `PICTURED` in `src/services/app/page/home/category-nav.tsx`. A category without a picture shows its first letter. |
| Banners, home sections, lookbook | `banners`, `collections` and `looks` in `items.ts`. They point at product ids, so change them with the products. Every product belongs to a look, or its page has no outfit. |
| Events, coupons, magazine, notices, FAQs, top announcement | `src/lib/sample-shop/content-items.ts`. Write them for the business and its products. Delivery, exchange and coupon rules must be the owner's real rules: ask once, and delete a coupon or event the owner will not honour. Dates are days from today, so the copy starts on the day `seed:catalog` runs. |
| What a review asks (height, weight, fit) | `reviewFields` in `src/lib/shop-info.ts`. Never write reviews. |
| Height and length recommendation | Three `기장` options per product, shortest first, and `heightRanges` in `src/services/app/state/shop.ts`. A shop that does not sell by length removes the 기장 options, the 기장별 팬츠 menu in `shopText.nav` and the height button in `shop-tools.tsx` and `page/account`. |
| Delivery fee and free delivery | `SHIPPING_FEE` and `FREE_SHIPPING_FROM` in `src/lib/sample-shop/bag.ts`, and `SHOP_SHIPPING_FEE` and `SHOP_FREE_SHIPPING_THRESHOLD` in `.env` and `upsert_envs` |
| Menu, search words, other text | `shopText` in `src/lib/ui-text.ts`, `src/services/app/page/layout/app-tabs.ts`, then `grep -rn "기장\|코디\|바지\|남성" src/services src/app src/lib/seo` |
| Colors | The `:root` and `.lk-shop` blocks under "가게 테마" in `src/app/globals.css`, `themeColor` in `src/lib/pwa/config.ts`. Keep text contrast at 4.5:1 or more. |
| Photos | `public/lowkey/`; sizes are set in `src/lib/sample-shop/index.ts`. Use the owner's photos. Without photos, keep the sample ones that still fit and give the owner the list of what to replace. |
| Favicon, app icon | `pnpm brand:icons <square picture>` |
| Share image | Edit `docs/brand/og.html`, open it at 1200×630 and save the screenshot as `public/og.png` |

## If something fails

| Problem | Do |
| --- | --- |
| `seed:catalog` stops | Check that both resources are `ready` and the migration ran, then run it again. It continues where it stopped and skips uploaded photos. |
| Photos point to an old storage | Remove `.agents/state/seed-photos.json` and run it again before any product is registered. |
| The shop is empty after switching | Step 7 did not finish. Take `NEXT_PUBLIC_SHOP_MODE` out, publish, finish step 7, then switch again. |
| The home or a product did not change on a rerun | Intended: saved homes and existing products are never overwritten. Edit them in the admin. |

## Tell the user

- What still uses the sample: photos, texts and details the owner did not give.
- The live shop looks like the one just checked. Give the full admin address and say where things are:
  상품과 SKU → 수정 → 상세페이지 for photos, text, colours, lengths and measurements;
  홈 화면 for the announcement line, banners, home sections and the lookbook; 이벤트, 쿠폰, 매거진,
  리뷰, 공지와 자주 묻는 것 under 콘텐츠; 재고 for stock.
- Products, prices, materials, measurements and stock are examples and the photos are
  AI-made. They must be replaced before selling, along with the business details. Each
  detail page says so at the bottom until the owner clears "맨 아래 안내".
- A height recommendation needs three `기장` options per product, shortest first.
- Orders open only after payment is set up. Until then checkout says payment is being
  prepared. When asked, continue with "Payment continuation" in `AGENTS.md`.

## Do not

- Do not switch to live before step 7 succeeds.
- Do not edit `src/lib/sample-shop` to change a live shop. Use the admin.
- Do not delete `src/lib/sample-shop` or `public/lowkey`: category pictures, the logo,
  stories and tests use them.
