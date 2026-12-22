"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  Clock3,
  Wallet,
  Egg,
  Sparkles,
  CookingPot,
  Flame,
  ChevronLeft,
  ChevronRight,
  Drumstick,
  Gauge,
  CookingPot as PanIcon,
} from "lucide-react";
import { recipes, Recipe } from "./data/recipes";
import { pans } from "./data/pans";
import { Save, Meta, useLocal } from "./shared";
import { InstagramIcon } from "./instagram-icon";
export function Cards({ items }: { items: Recipe[] }) {
  return (
    <div className="cards">
      {items.map((r) => (
        <article key={r.slug}>
          <Link href={"/resep/" + r.slug}>
            <div className="photo">
              <Image
                fill
                sizes="(max-width:540px) 93vw,(max-width:900px) 45vw,320px"
                alt={r.title}
                src={r.image}
              />
              {r.source && (
                <span className="sourceBadge">
                  <InstagramIcon size={16} />
                  @{r.account}
                </span>
              )}
            </div>
            <div className="pad">
              <h3>{r.title}</h3>
              <Meta r={r} />
              <span className="tag">
                <CookingPot />
                {pans[r.pan[0]].name}
              </span>
            </div>
          </Link>
          <Save r={r} />
        </article>
      ))}
    </div>
  );
}
const quick = ["≤15 menit", "Hemat", "Telur", "Tanpa ribet"];
export function Home() {
  const [idx, set] = useState(0),
    r = recipes[[4, 0, 3][idx]];
  const [last] = useLocal("last", ""),
    resume = recipes.find((i) => i.slug === last);
  return (
    <div className="wrap home">
      <section className="hero">
        <Image
          key={r.slug}
          src={r.image}
          alt={r.title}
          fill
          priority
          sizes="(max-width:700px) 100vw, 960px"
        />
        <div className="intro">
          <h1>
            Masak apa
            <br />
            <em>hari ini?</em>
            <svg
              viewBox="0 0 64 60"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
            >
              <path d="M8 29 Q14 14 14 5 M23 38 L47 16 M32 53 L59 49" />
            </svg>
          </h1>
          <form action="/resep" className="search">
            <Search />
            <input
              name="q"
              placeholder="Cari resep atau bahan..."
              aria-label="Cari resep atau bahan"
            />
            <button aria-label="Cari">
              <ArrowRight />
            </button>
          </form>
          <div className="chips">
            {quick.map((q, i) => {
              const Icon = [Clock3, Wallet, Egg, Sparkles][i];
              return (
                <Link href={"/resep?cepat=" + i} key={q}>
                  <Icon />
                  {q}
                </Link>
              );
            })}
          </div>
        </div>
        <div className="caption">
          <Link href={"/resep/" + r.slug}>
            {r.title}
            <ArrowUpRight />
          </Link>
          <button
            aria-label="Resep sebelumnya"
            onClick={() => set((idx + 2) % 3)}
          >
            <ChevronLeft />
          </button>
          <button
            aria-label="Resep berikutnya"
            onClick={() => set((idx + 1) % 3)}
          >
            <ChevronRight />
          </button>
        </div>
      </section>
      {resume && (
        <Link className="strip" href={"/resep/" + last + "/masak"}>
          Lanjut masak · {resume.title}
          <ArrowRight />
        </Link>
      )}
      <div className="sectionTitle">
        <h2>
          <Flame fill="currentColor" />
          Resep Pilihan
        </h2>
        <Link className="red" href="/resep">
          Lihat semua <ArrowRight />
        </Link>
      </div>
      <Cards items={recipes.slice(0, 4)} />
      <Link className="strip" href="/pan">
        <Image width={96} height={75} src="/15.webp" alt="" />
        <div>
          <h3>Panduan Wajan</h3>Kenali 10 jenis wajan dan bandingkan harganya.
        </div>
        <ArrowRight />
      </Link>
    </div>
  );
}
export function Library() {
  const params = useSearchParams();
  return (
    <Filters
      key={params.toString()}
      q={params.get("q") || ""}
      quickId={params.get("cepat")}
      saved={params.has("simpan")}
    />
  );
}
function Filters({
  q,
  quickId,
  saved,
}: {
  q: string;
  quickId: string | null;
  saved: boolean;
}) {
  const [list] = useLocal<string[]>("saved", []);
  const [search, set] = useState(q);
  const options = [
    ["Bahan utama", "Telur", "Ayam", "Tempe", "Sayur", "Mie", "Nasi"],
    ["Waktu", "≤15 menit", "≤30 menit", ">30 menit"],
    ["Budget", "Hemat", "Standar"],
    ["Level", "Pemula", "Menengah"],
    ["Wajan", ...pans.map((p) => p.name)],
  ];
  const [f, update] = useState(
    options.map((o, i) =>
      quickId !== null && [1, 2, 0, 3][+quickId] === i
        ? quickId === "3"
          ? "Pemula"
          : quick[+quickId]
        : "",
    ),
  );
  const result = recipes.filter(
    (r) =>
      (!saved || list.includes(r.slug)) &&
      [r.title, ...r.ingredients.map((x) => x.name)]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase()) &&
      (!f[0] || r.main === f[0]) &&
      (!f[1] ||
        (f[1][0] === ">"
          ? r.time > 30
          : r.time <= (f[1].includes("15") ? 15 : 30))) &&
      (!f[2] || r.budget === f[2]) &&
      (!f[3] || r.level === f[3]) &&
      (!f[4] || r.pan.some((i) => pans[i].name === f[4])),
  );
  return (
    <div className="wrap page">
      <h1>{saved ? "Resep Tersimpan" : "Jelajah Resep"}</h1>
      <div className="search">
        <Search />
        <input
          type="search"
          aria-label="Cari resep atau bahan"
          placeholder="Cari resep atau bahan..."
          value={search}
          onChange={(e) => set(e.target.value)}
        />
      </div>
      <div className="filters">
        {options.map(([label, ...values], i) => {
          const Icon = [Drumstick, Clock3, Wallet, Gauge, PanIcon][i];
          return (
          <label className="filterField" key={label}>
            <Icon aria-hidden size={17} />
          <select
            key={label}
            aria-label={label}
            value={f[i]}
            onChange={(e) =>
              update(f.map((v, j) => (i === j ? e.target.value : v)))
            }
          >
            <option value="">{label}</option>
            {values.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
          </label>
          );
        })}
        <button
          className="red"
          onClick={() => {
            set("");
            update(options.map(() => ""));
          }}
        >
          Reset
        </button>
      </div>
      {result.length ? (
        <Cards items={result} />
      ) : (
        <p>
          {saved && !list.length
            ? "Belum ada resep tersimpan. Gunakan ikon penanda di kartu resep."
            : "Resep tidak ditemukan. Coba ubah filter."}{" "}
          <Link className="red" href="/resep">
            Semua resep
          </Link>
        </p>
      )}
    </div>
  );
}
