"use client";
import { useState } from "react";
import Link from "next/link";
import { Trash2, ShoppingBasket, Copy, Send, ChevronDown } from "lucide-react";
import { Food } from "./food";
import { recipes } from "./data/recipes";
import { shoppingList } from "./data/shopping";
import type { Overrides } from "./data/cost";
import { useLocal, type Basket } from "./shared";
import "./shopping.css";

const money = (n: number) => "Rp" + n.toLocaleString("id-ID");
export function Shopping() {
  const [bag, set] = useLocal<Basket>("basket", {}),
    [done, check] = useLocal<string[]>("bought", []),
    [prices] = useLocal<Overrides>("myPrices", {}),
    [sprouts] = useLocal("taoge-telur-dadar-sayur", false);
  const [status, say] = useState("");
  const dishes = recipes
    .filter((r) => bag[r.slug])
    .map((r) => ({
      r,
      scale: bag[r.slug],
      sprouts: r.slug === "telur-dadar-sayur" && sprouts,
    }));
  const { rows, total, remaining, missing } = shoppingList(
    dishes,
    prices,
    done,
  );
  const title = missing ? "Subtotal sementara" : "Estimasi total belanja";
  const label = (x: (typeof rows)[number]) => x.amount + " " + x.name;
  const text = [
    "Daftar Belanja",
    ...dishes.map(
      ({ r, scale }) => r.title + " · " + scale * r.serves + " porsi",
    ),
    "",
    ...rows.map(
      (x) =>
        (x.checked ? "[x] " : "[ ] ") +
        label(x) +
        (x.pack
          ? " — " +
            x.count +
            " × " +
            x.size +
            " · " +
            money(x.subtotal) +
            (x.partial ? " (sisa " + x.left + " kemasan)" : "")
          : " — harga belum tersedia"),
    ),
    "",
    title + " " + money(total),
    "Sisa belanja " + money(remaining),
    "Belum termasuk ongkir.",
  ].join("\n");
  return (
    <div className="wrap narrow page stack shopping">
      <h1>Daftar Belanja</h1>
      {!dishes.length ? (
        <>
          <p>Daftarmu masih kosong. Tambahkan bahan dari halaman resep.</p>
          <Link href="/resep" className="primary">
            Jelajah Resep
          </Link>
        </>
      ) : (
        <>
          <section className="cartTotal" aria-live="polite">
            <div className="cartFigures">
              <div>
                <span>{title}</span>
                <strong>{money(total)}</strong>
              </div>
              <div>
                <span>Sisa belanja</span>
                <strong>{money(remaining)}</strong>
              </div>
            </div>
            <p>
              Jumlah bahan digabung lalu dibulatkan ke kemasan utuh. Centang
              bahan yang sudah dibeli atau tersedia di rumah. Ongkir belum
              termasuk.
            </p>
            {missing && <p>Ada bahan tanpa harga yang belum masuk hitungan.</p>}
          </section>
          <section className="panel cartRecipes">
            <div className="row">
              <h2>{dishes.length} resep</h2>
              <Link href="/resep" className="red">
                + Tambah resep
              </Link>
            </div>
            {dishes.map(({ r, scale }) => (
              <div key={r.slug} className="cartRecipe">
                <Link href={"/resep/" + r.slug}>
                  {r.title} <small>{scale * r.serves} porsi</small>
                </Link>
                <button
                  aria-label={"Hapus " + r.title}
                  onClick={() => {
                    const next = { ...bag };
                    delete next[r.slug];
                    set(next);
                    check(done.filter((v) => !v.startsWith(r.slug + "-")));
                    say("");
                  }}
                >
                  <Trash2 />
                </button>
              </div>
            ))}
          </section>
          <section className="panel cartItems">
            <div className="row">
              <h2>
                <ShoppingBasket />
                Bahan
              </h2>
              <span>
                {rows.filter((x) => x.checked).length} dari {rows.length} siap
              </span>
            </div>
            {rows.map((x) => (
              <div className="cartItem" key={x.id}>
                <Food name={x.name} />
                <label>
                  <input
                    type="checkbox"
                    checked={x.checked}
                    ref={(node) => {
                      if (node) node.indeterminate = x.partial;
                    }}
                    onChange={(e) => {
                      const keys = x.parts.map((p) => p.key);
                      check(
                        e.target.checked
                          ? [...new Set([...done, ...keys])]
                          : done.filter((v) => !keys.includes(v)),
                      );
                      say("");
                    }}
                  />
                  <span>
                    <b>{label(x)}</b>
                    <small>
                      {x.pack
                        ? x.count + " kemasan × " + money(x.price)
                        : "Harga belum tersedia"}
                    </small>
                  </span>
                  <strong>{x.pack ? money(x.subtotal) : "—"}</strong>
                </label>
                <details>
                  <summary>
                    <ChevronDown />
                    {x.size || "Rincian"}
                    {x.parts.length > 1 && " · " + x.parts.length + " resep"}
                  </summary>
                  {x.parts.map((part) => (
                    <p key={part.key}>
                      {part.title} ·{" "}
                      {part.used.toLocaleString("id-ID", {
                        maximumFractionDigits: 3,
                      })}{" "}
                      {x.unit}
                      {part.checked ? " ✓" : ""}
                    </p>
                  ))}
                </details>
                {x.partial && (
                  <small>
                    Masih perlu {x.left} kemasan · {money(x.remaining)}
                  </small>
                )}
              </div>
            ))}
          </section>
          <div className="cartActions">
            <button
              className="secondary"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(text);
                  say("Tersalin");
                } catch {
                  say("Salin manual");
                }
              }}
            >
              <Copy />
              {status || "Salin daftar"}
            </button>
            <a
              className="primary"
              href={"https://wa.me/?text=" + encodeURIComponent(text)}
            >
              <Send />
              Bagikan via WhatsApp
            </a>
          </div>
          {status === "Salin manual" && (
            <textarea
              aria-label="Isi daftar"
              readOnly
              value={text}
              onFocus={(e) => e.target.select()}
            />
          )}
        </>
      )}
    </div>
  );
}
