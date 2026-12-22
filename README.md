# MasakYuk

A phone-first Indonesian recipe library, cook mode and cookware guide. Next.js App Router, TypeScript and Tailwind let the app pre-render the recipe and cookware pages with metadata, split code by route and serve responsive local images. There is no database or account service.

## Run

Use Node 22 or 24 and npm. Run `npm ci` and `npm run dev`. Open http://localhost:3000.

For production, set NEXT_PUBLIC_SITE_URL to your canonical site origin before building so social cards and recipe JSON-LD use the right host. Run `npm run build`, `npm run check`, then `npm start`. Use a Next.js host with image optimization. All routes support direct navigation.

For browser verification, run `npm start -- -p 3210 -H 127.0.0.1` and in a second terminal run `npm test`. The smoke script uses installed Google Chrome through Playwright. Override PORT for another local server.

## Routes

- / shows photo features, search, quick filters, a resume link and the first four recipes.
- /resep supports q, cepat and simpan query parameters. /resep/[slug] includes portion controls, a checklist, source links and shopping actions.
- /resep/[slug]/masak supports arrows, horizontal swipes and Escape. The timer tracks a deadline across tab visibility changes. Leaving a step or reloading stops its timer. Step position survives. Elapsed time on completion is for this visit. Sound, vibration and screen wake lock depend on browser support and permissions.
- /pan and /pan/[slug] show type photos, care advice, source links and recipes. /bandingkan compares two or three pans. The table scrolls inside its own container.
- /belanja combines quantities across recipes before rounding up to whole packs. Updating a recipe replaces its portion count. The checklist reduces the remaining budget. Both totals appear in the copied list and WhatsApp draft.

## Editing

- src/data/config.ts defines the brand and default origin.
- src/data/recipes.ts contains 22 dishes. Thirteen are curated from Instagram creators (checked 2026-12-22): nine from @resepsatset_rudy, Sup Selada Ayam from @martinpraja and Tumis Pare Kikil Tahu from @dapurade50 (captions read from the exact reel, photo from its thumbnail), plus Cah Telur Kangkung from @hendrikpyong and Buncis Telur Belacan from @adekoerniawan_s (amounts quoted from their captions in checked articles, credit links to the creator profile because the exact reel was not verified). Amounts follow the captions, ingredient groups keep the caption breakdown (Bahan utama / Bumbu halus / Saus & bumbu and similar), steps are rewritten in short form, and each detail page and card credits the owning account with an Instagram icon. The other nine are original starter examples. Ingredient amounts use quarter increments. Each step references zero-based ingredient positions, one digit per position, or comma-separated positions above ten ingredients. The first pan ID is the primary suggestion. Budget, time and servings are editorial estimates. No verified ingredient costs were provided.
- src/data/recipe-photos.ts embeds ten curated dish photos as WebP data URIs cropped from the credited creators' reel thumbnails, because binary files cannot pass the GitHub push connector. Replace them with public/*.webp copies if the binaries are uploaded through the GitHub web UI. Confirm reuse rights with the creator before publication.
- src/data/pans.ts contains 10 pan types and 22 price entries including separate retailers for the same item. The supplied 21 December 2026 snapshot is not a live feed. Most links are store indexes. Update amount, date and link together. The unconfirmed SUS304 size is omitted. Check the exact model for induction compatibility.
- public contains optimized WebP files. src/data/images.json pairs the source page and retrieved image URL by ID. Where only an image link was supplied, both fields use it. Photos represent the dish or type, not a specific seller listing. Confirm reuse rights or replace with owned or licensed photos before publication.
- Browser state uses the masakyuk: prefix in localStorage. Keep recipe slugs, pan IDs and ingredient order stable when updating data, or migrate saved state. If persistence is blocked, changes last for the current page session.

## Ingredient visuals and motion

Run `node tests/visuals.cjs` against the production preview to check all ingredient rows, step animations, package enlargement, Escape handling and reduced-motion support. The existing browser test still runs with `npm test`.

The cooking diagrams in src/demo.tsx are original animated SVG illustrations keyed by Indonesian step title. Add an entry to scenes when renaming or adding a step. Each animation loops independently of the actual cooking timer. Pausing the illustration leaves the timer running.

The original ingredient icons in public/bahan can be rebuilt with `node scripts/ingredients.cjs`. Edit the name mapping in src/food.tsx when introducing new ingredients. The two brand photos are local WebP versions of reference packaging from [Ladaku on Shopee](https://shopee.co.id/LADA-MERICA-BUBUK-4-GRAM-RENCENG-12-PCS-i.512480138.10972902429) and [Desaku on eBay](https://www.ebay.com/itm/405846162276). Verify usage rights before publishing. Printed prices and pack sizes are part of the photo and do not determine recipe quantities.

## Ingredient price catalog

The /bahan route reads 81 reference listings from src/data/prices.json (Blibli, Tokopedia, and Shopee sources, checked 2026-12-21/22), including 26 lite/small packs flagged `lite: true` (500 ml oil, 500 g sugar/flour, sachet seasonings, 65 ml coconut milk, and similar) with a "Kemasan kecil" filter and badge. Lite variants are catalog-only: src/data/cost.ts excludes them so recipe estimates keep using standard pack sizes. /bahan?resep=telur-dadar-sayur filters the catalog to a recipe, including the optional bean sprouts. The catalog uses the same ingredient IDs as the visual checklist. Add new names in src/food.tsx and check that they resolve to an icon.

Each record represents an observed Blibli offer per pack, not a national average or a recipe total. The checkedAt field records the research date, not the seller update date. Prices are manually maintained. Check source links and refresh seller, product, pack size, price and date together. Some links point to price indexes, so a specific item may move. Cooked rice uses a ready-to-eat CJ pack. The Desaku 6 g offer differs from the general 10 g reference photograph.

The local market icons in public/toko use the favicons of blibli.com, shopee.co.id, erablue.id, myhartono.com and tokopedia.com via Google's favicon service. The browser loads the local copies.

Run `node tests/prices.cjs` on the production preview to verify price filters, source links, screen widths and the finish/restart interaction.

## Estimasi biaya memasak

Ringkasan pada halaman resep, mode masak, dan layar selesai memakai fungsi estimate di src/data/cost.ts. Setiap baris bahan dihitung sekali. Biaya = harga kemasan × jumlah yang dipakai / isi kemasan, lalu total dibagi jumlah porsi. Pembulatan rupiah hanya untuk tampilan. Bahan tanpa konversi tidak dimasukkan ke subtotal dan diberi tanda. Pilihan taoge menggantikan kangkung dalam estimasi resep dan daftar belanja.

Sesuaikan tabel basis bila ukuran di prices.json berubah. Bobot telur, sayuran, ikat, papan dan takaran dapur adalah asumsi. Ketumbar memakai 6 g per saset, nilai tengah rentang [5–7 g dari penjual](https://www.blibli.com/p/desaku-ketumbar-bubuk-sachet-renceng-12-pcs/ps--BLG-70029-10864). Untuk nasi rumahan, isi harga dan bobot hasil masak menggantikan nasi kemasan. Biaya minyak memakai seluruh takaran, meskipun sebagian mungkin tersisa.

Harga sendiri dan berat atau volume kemasan tersimpan lokal di masakyuk:myPrices untuk semua resep. Harga katalog tetap utuh. Jalankan node tests/cost.cjs dengan server lokal untuk menguji semua resep, pengali, pilihan sayur, perubahan harga dan reset.

Jalankan node tests/shopping.cjs untuk memeriksa penggabungan bahan, ukuran kemasan, harga pribadi, centang tersimpan, tautan WhatsApp, dan penghapusan resep di /belanja.
