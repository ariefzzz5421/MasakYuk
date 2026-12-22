"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, CalendarDays, LayoutGrid, Drumstick, Carrot, Leaf, Wheat, Package } from "lucide-react";
import { Market, MarketLite, dateID, shopeeSearchUrl } from "./market";
import { foodId } from "./data/food-id";
import { Food } from "./food";
import { recipes } from "./data/recipes";
import { rupiah } from "./data/pans";
import rawData from "./data/prices.json";
type PriceItem = {
  name: string;
  category: string;
  size: string;
  price: number;
  seller: string;
  checkedAt: string;
  url: string;
  store?: string;
  lite?: boolean;
};
const data = rawData as PriceItem[];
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
    [slug, setSlug] = useState(initial),
    [liteOnly, setLiteOnly] = useState(false);
  const dish = recipes.find((r) => r.slug === slug);
  const items = data.filter(
    (x) =>
      (section === "Semua" || x.category === section) &&
      (!liteOnly || x.lite) &&
      (!dish ||
        dish.ingredients.some(
          (item) =>
            foodId(item.name) === foodId(x.name) ||
            (x.name === "Taoge" && item.name.includes("taoge")),
        )) &&
      [x.name, x.size, x.seller, x.store || "Blibli", x.lite ? "lite kecil sachet" : ""]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  const dates = [...new Set(data.map((x) => x.checkedAt))];
  function reset() {
    setSearch("");
    setSection("Semua");
    setSlug("");
    setLiteOnly(false);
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
        <button
          className="secondary liteToggle"
          aria-pressed={liteOnly}
          onClick={() => setLiteOnly(!liteOnly)}
        >
          <Package aria-hidden size={17} />
          Kemasan kecil
        </button>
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
            <section className="grocery" key={item.name + item.size + (item.store || "")}>
              <div className="groceryTop">
                <Food name={item.name} />
                <div>
                  <h3>{item.name}</h3>
                  <span>
                    {item.size}
                    {item.lite && (
                      <em className="liteBadge">Kemasan kecil</em>
                    )}
                  </span>
                </div>
              </div>
              <strong>{rupiah(item.price)}</strong>
              {dates.length > 1 && (
                <small>Dicek {dateID(item.checkedAt)}</small>
              )}
              <Market store={item.store || "Blibli"} seller={item.seller} url={item.url} />
              {item.store === "Shopee" ? (
                <MarketLite
                  store="Tokopedia"
                  url={
                    "https://www.tokopedia.com/search?q=" +
                    encodeURIComponent(item.name + " " + item.size)
                  }
                  label="Cari bahan ini di Tokopedia"
                />
              ) : (
                <MarketLite
                  store="Shopee"
                  url={shopeeSearchUrl(item.name)}
                  label="Cari bahan ini di Shopee"
                />
              )}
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
