"use client";
import { Market, dateID } from "./market";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, GitCompare } from "lucide-react";
import { Pan, pans, rupiah } from "./data/pans";
import { recipes } from "./data/recipes";
import { useLocal, toggle } from "./shared";
import { Cards } from "./library";
const budgets = [
  "Semua harga",
  "< Rp150rb",
  "Rp150–400rb",
  "Rp400rb–1jt",
  "> Rp1jt",
];
function Pick({ p }: { p: Pan }) {
  const [ids, set] = useLocal<number[]>("compare", []),
    on = ids.includes(p.i);
  return (
    <button
      className="secondary"
      aria-pressed={on}
      disabled={!on && ids.length >= 3}
      onClick={() => set(toggle(ids, p.i))}
    >
      {on ? "✓ Dipilih" : "Pilih"} · {p.name}
    </button>
  );
}
function CompareLink() {
  const [ids] = useLocal<number[]>("compare", []);
  return (
    <Link className="primary" href="/bandingkan">
      <GitCompare />
      Bandingkan ({ids.length}/3)
    </Link>
  );
}
function Photo({ p }: { p: Pan }) {
  return (
    <div className="photo pan">
      <Image
        fill
        sizes="(max-width:700px) 94vw,440px"
        src={p.image}
        alt={p.name}
      />
    </div>
  );
}
export function Guide() {
  const [filter, set] = useState(0);
  return (
    <div className="wrap page">
      <h1>Panduan Wajan</h1>
      <div className="filters">
        <select
          aria-label="Harga"
          value={filter}
          onChange={(e) => set(+e.target.value)}
        >
          {budgets.map((v, i) => (
            <option value={i} key={v}>
              {v}
            </option>
          ))}
        </select>
        <CompareLink />
      </div>
      <p>
        Harga contoh dari catatan 21 Des 2026, bisa berubah. Buka jenis wajan
        untuk melihat produk, sumber harga dan cara merawatnya.
      </p>
      <div className="cards mt-6">
        {pans
          .filter(
            (p) =>
              !filter ||
              p.products.some(
                (v) =>
                  [
                    true,
                    v.price < 150000,
                    v.price >= 150000 && v.price <= 400000,
                    v.price > 400000 && v.price <= 1000000,
                    v.price > 1000000,
                  ][filter],
              ),
          )
          .map((p) => (
            <article key={p.slug}>
              <Link href={"/pan/" + p.slug}>
                <Photo p={p} />
                <div className="pad stack">
                  <h3>{p.name}</h3>
                  <small>
                    {p.material} · {p.coating}
                  </small>
                  <p>{p.best}</p>
                  <strong>{p.price}</strong>
                </div>
              </Link>
              <div className="pad">
                <Pick p={p} />
              </div>
            </article>
          ))}
      </div>
    </div>
  );
}
const matches = (p: Pan) => recipes.filter((r) => r.pan.includes(p.i));
const rows: [string, (p: Pan) => string][] = [
  ["Bahan", (p) => p.material],
  ["Antilengket", (p) => p.coating],
  ["Panas", (p) => p.heat],
  ["Berat", (p) => p.weight],
  ["Cocok untuk", (p) => p.best],
  ["Hindari", (p) => p.avoid],
  ["Perawatan", (p) => p.care],
  ["Kompor", (p) => p.stove + " Induksi belum terverifikasi."],
  ["Harga", (p) => p.price],
  [
    "Resep",
    (p) =>
      matches(p)
        .map((r) => r.title)
        .join(", "),
  ],
];
export function PanPage({ r: p }: { r: Pan }) {
  return (
    <div className="wrap page">
      <Link className="red" href="/pan">
        <ArrowLeft />
        Panduan Wajan
      </Link>
      <div className="split">
        <section className="stack">
          <Photo p={p} />
          <a className="red" href={p.imageSourceUrl}>
            Sumber foto jenis wajan
          </a>
          <Pick p={p} />
          <CompareLink />
        </section>
        <section className="stack">
          <h1>{p.name}</h1>
          <p>{p.en}</p>
          {rows.slice(0, -1).map(([k, get]) => (
            <div key={k}>
              <strong>{k}</strong>
              <p>{get(p)}</p>
            </div>
          ))}
        </section>
      </div>
      <h2>Contoh produk</h2>
      <p>
        Foto mewakili jenis wajan. Harga mengikuti catatan produk atau indeks
        toko.
      </p>
      <div className="products">
        {p.products.map((x, i) => (
          <section key={i} className="panel offer">
            <h3>{x.name}</h3>
            <span>{x.size.replace(/( · )?mulai/, "")}</span>
            <strong>
              {x.size.includes("mulai") && "Mulai "}
              {rupiah(x.price)}
              {x.high ? " – " + rupiah(x.high) : ""}
            </strong>
            <Market store={x.store} url={x.url} />
            <small>Harga dicek {dateID(x.checkedAt)}, bisa berubah</small>
          </section>
        ))}
      </div>
      <h2>Resep yang cocok</h2>
      <Cards items={matches(p)} />
    </div>
  );
}
export function Compare() {
  const [ids] = useLocal<number[]>("compare", []),
    items = pans.filter((p) => ids.includes(p.i));
  return (
    <div className="wrap page">
      <h1>Bandingkan Wajan</h1>
      <p>Pilih 2–3 jenis wajan. Ketuk lagi untuk menghapus pilihan.</p>
      <div className="filters">
        {pans.map((p) => (
          <Pick key={p.slug} p={p} />
        ))}
      </div>
      {items.length >= 2 && (
        <div className="tableBox">
          <table>
            <thead>
              <tr>
                <th>Jenis</th>
                {items.map((p) => (
                  <th key={p.slug}>
                    <Link className="red" href={"/pan/" + p.slug}>
                      {p.name}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([k, get]) => (
                <tr key={k}>
                  <th>{k}</th>
                  {items.map((p) => (
                    <td key={p.slug}>{get(p)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
