"use client";
import { useId, useState } from "react";
import Link from "next/link";
import { ChevronDown, Wallet } from "lucide-react";
import { estimate, type Overrides } from "./data/cost";
import { amount, type Recipe } from "./data/recipes";
import { useLocal } from "./shared";
import { MarketLite, shopeeSearchUrl } from "./market";
import "./cost.css";

const money = (value: number) =>
  "Rp" + Math.round(value).toLocaleString("id-ID");
const number = (value: number) =>
  value.toLocaleString("id-ID", { maximumFractionDigits: 2 });
export function Cost({
  r,
  scale,
  compact = false,
}: {
  r: Recipe;
  scale: number;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState<string | null>(null);
  const [prices, save] = useLocal<Overrides>("myPrices", {});
  const [sprouts, choose] = useLocal("taoge-" + r.slug, false);
  const { total, each, missing, lines } = estimate(r, scale, prices, sprouts);
  const id = useId();
  const hasChoices = r.ingredients.some((x) => x.name.includes("atau taoge"));
  const personal = lines.some((row) => row && prices[row.id]);
  return (
    <div className={"estimate" + (compact ? " compactCost" : "")}>
      <button
        className="estimateHead"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          setOpen(!open);
          setEdit(null);
        }}
      >
        <Wallet aria-hidden />
        <span aria-live="polite">
          <span>
            {missing ? "Subtotal bahan" : "Estimasi bahan"} · {r.serves * scale}{" "}
            porsi{personal ? " · disesuaikan" : ""}
          </span>
          <span className="costNumbers">
            <strong>{money(total)}</strong>
            <span>{money(each)} / porsi</span>
          </span>
        </span>
        <ChevronDown aria-hidden className="chevron" />
      </button>
      <div id={id} hidden={!open} className="breakdown">
        {open && (
          <>
            <p>
              Biaya dihitung dari jumlah yang dipakai sesuai resep. Minyak
              dihitung penuh sesuai takaran. Gas, listrik, dan ongkir belum
              termasuk.
            </p>
            {hasChoices && (
              <label className="costChoice">
                Sayur untuk estimasi
                <select
                  value={sprouts ? "taoge" : "kangkung"}
                  onChange={(e) => {
                    choose(e.target.value === "taoge");
                    setEdit(null);
                  }}
                >
                  <option value="kangkung">Kangkung</option>
                  <option value="taoge">Taoge</option>
                </select>
              </label>
            )}
            {lines.map((line, i) => {
              if (!line)
                return (
                  <div className="costLine" key={i}>
                    {r.ingredients[i].name} · Belum dihitung
                  </div>
                );
              const {
                id: key,
                item,
                product,
                used,
                unit,
                offer,
                pack,
                cost,
              } = line;
              const name = item.name.includes("atau taoge")
                ? product.name
                : item.name;
              return (
                <div key={key} className="costLine">
                  <div>
                    <b>{name}</b>
                    <strong>{money(cost)}</strong>
                  </div>
                  <div className="costMeta">
                    <div>
                      <span>
                        {amount(item, scale)}
                        {!["gram", "ml"].includes(item.unit) &&
                          " ≈ " + number(used) + " " + unit}
                      </span>{" "}
                      <small>
                        {prices[key] ? "Harga sendiri" : "Acuan"} ·{" "}
                        {money(offer.price)} / {number(offer.pack)} {unit}
                      </small>
                    </div>
                    <span className="costSources">
                      <MarketLite
                        store="Blibli"
                        url={product.url}
                        label="Sumber harga"
                      />
                      <MarketLite
                        store="Shopee"
                        url={shopeeSearchUrl(product.name)}
                        label="Cari di Shopee"
                      />
                    </span>
                    <button
                      onClick={() => setEdit(edit === key ? null : key)}
                      aria-label={"Ubah harga " + name}
                      aria-expanded={edit === key}
                    >
                      {edit === key ? "Batal" : "Ubah"}
                    </button>
                  </div>

                  {edit === key && (
                    <form
                      key={key}
                      onSubmit={(e) => {
                        e.preventDefault();
                        const fields = new FormData(e.currentTarget);
                        save({
                          ...prices,
                          [key]: {
                            price: Number(fields.get("price")),
                            pack: Number(fields.get("pack")),
                          },
                        });
                        setEdit(null);
                      }}
                    >
                      <label>
                        Harga beli (Rp)
                        <input
                          type="number"
                          name="price"
                          inputMode="numeric"
                          required
                          min="0"
                          max="1000000000"
                          defaultValue={offer.price}
                        />
                      </label>
                      <label>
                        Isi ({unit})
                        <input
                          type="number"
                          name="pack"
                          inputMode="decimal"
                          required
                          min="0.01"
                          max="1000000"
                          step="0.01"
                          defaultValue={offer.pack}
                        />
                      </label>
                      <small>
                        Berlaku untuk {product.name} di semua resep pada
                        perangkat ini.
                      </small>
                      <button className="primary" type="submit">
                        Simpan harga
                      </button>
                      {prices[key] && (
                        <button
                          className="red"
                          type="button"
                          onClick={() => {
                            const next = { ...prices };
                            delete next[key];
                            save(next);
                            setEdit(null);
                          }}
                        >
                          Pakai acuan {money(product.price)} / {number(pack)}{" "}
                          {unit}
                        </button>
                      )}
                    </form>
                  )}
                </div>
              );
            })}
            <p>
              Bobot satuan dapur dan isi ikat atau papan adalah perkiraan. Untuk
              rentang berat, perhitungan memakai nilai tengah. Pembulatan
              dilakukan setelah penjumlahan.
            </p>
            <Link href={"/bahan?resep=" + r.slug} className="red">
              Lihat harga dan sumber →
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
