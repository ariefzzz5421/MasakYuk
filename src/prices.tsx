"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, CalendarDays, LayoutGrid, Drumstick, Carrot, Leaf, Wheat } from "lucide-react";
import { Market, MarketLite, dateID, shopeeSearchUrl } from "./market";
import { foodId } from "./data/food-id";
import { Food } from "./food";
import { recipes } from "./data/recipes";
import { rupiah } from "./data/pans";
import data from "./data/prices.json";
const categories = ["Semua", "Protein", "Sayur", "Bumbu", "Pokok"];
const categoryIcons = [LayoutGrid, Drumstick, Carrot, Leaf, Wheat];
export function Prices() {
  const params = useSearchParams();
  return (
    <Catalog key={params.toString()} initial={params.get("resep") || ""} />
  );
}
function Catalog({ initial }: { initial: string }) {
  const [search, setSearch] = useState(""),
    [section, setSection] = useState("Semua"),
    [slug, setSlug] = useState(initial);
  const dish = recipes.find((r) => r.slug === slug);
  const items = data.filter(
    (x) =>
      (section === "Semua" || x.category === section) &&
      (!dish ||
        dish.ingredients.some(
          (item) =>
            foodId(item.name) === foodId(x.name) ||
            (x.name === "Taoge" && item.name.includes("taoge")),
        )) &&
      [x.name, x.size, x.seller]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  const dates = [...new Set(data.map((x) => x.checkedAt))];
  function reset() {
    setSearch("");
    setSection("Semua");
    setSlug("");
  }
  return (
    <>
      <div className="catalogTools">
        <div className="search">
          <Search />
          <input
            aria-label="Cari bahan atau merek"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari bahan atau merek..."
          />
        </div>
        <select
          aria-label="Filter resep"
          value={dish?.slug || ""}
          onChange={(e) => setSlug(e.target.value)}
        >
          <option value="">Semua resep</option>
          {recipes.map((r) => (
            <option value={r.slug} key={r.slug}>
              {r.title}
            </option>
          ))}
        </select>
      </div>
      <div className="categoryBar">
        {categories.map((c, i) => {
          const Icon = categoryIcons[i];
          return (
            <button
              className="secondary"
              key={c}
              aria-pressed={section === c}
              onClick={() => setSection(c)}
            >
              <Icon aria-hidden size={17} />
              {c}
            </button>
          );
        })}
      </div>
      <div className="catalogInfo">
        <strong role="status">{items.length} bahan</strong>
        {dates.length === 1 && (
          <span>
            <CalendarDays size={16} />
            Dicek {dateID(dates[0])}
          </span>
        )}
      </div>
      {items.length ? (
        <div className="groceryGrid">
          {items.map((item) => (
            <section className="grocery" key={item.name}>
              <div className="groceryTop">
                <Food name={item.name} />
                <div>
                  <h3>{item.name}</h3>
                  <span>{item.size}</span>
                </div>
              </div>
              <strong>{rupiah(item.price)}</strong>
              {dates.length > 1 && (
                <small>Dicek {dateID(item.checkedAt)}</small>
              )}
              <Market store="Blibli" seller={item.seller} url={item.url} />
              <MarketLite
                store="Shopee"
                url={shopeeSearchUrl(item.name)}
                label="Cari bahan ini di Shopee"
              />
            </section>
          ))}
        </div>
      ) : (
        <div className="panel">
          <p>Tidak ada bahan yang cocok.</p>
          <button className="red" onClick={reset}>
            Hapus semua filter
          </button>
        </div>
      )}
      <p className="catalogNote">
        Foto kemasan membantu mengenali merek. Gunakan ukuran yang tertulis di
        kartu untuk membandingkan harga. Beberapa tautan membuka daftar produk
        toko.
      </p>
    </>
  );
}
