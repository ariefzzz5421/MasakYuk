"use client";
import { Food } from "./food";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Play, ShoppingBasket, Trash2, ArrowLeft } from "lucide-react";
import { Recipe, recipes, amount } from "./data/recipes";
import { pans } from "./data/pans";
import { Meta, Save, useLocal, toggle, Basket } from "./shared";
import { Ingredients } from "./ingredients";
export function Detail({ r }: { r: Recipe }) {
  const [scale] = useLocal("scale" + r.slug, 1),
    [bag, set] = useLocal<Basket>("basket", {}),
    [progress] = useLocal("step" + r.slug, 0);
  return (
    <div className="wrap page">
      <Link href="/resep" className="red">
        <ArrowLeft />
        Jelajah Resep
      </Link>
      <div className="split">
        <div className="photo">
          <Image
            alt={r.title}
            fill
            priority
            sizes="(max-width:760px) 100vw, 600px"
            src={r.image}
          />
          <Save r={r} />
        </div>
        <div className="stack">
          <h1>{r.title}</h1>
          <Meta r={r} />
          <p>{r.description}</p>
          <p>
            Anggaran · {r.budget} <br />
            <Link className="red" href={"/bahan?resep=" + r.slug}>
              Cek harga per kemasan →
            </Link>
          </p>
          <div>
            {r.source ? (
              <>
                <a className="red" href={r.source}>
                  Inspirasi resep: @resepsatset_rudy
                </a>{" "}
                ·{" "}
                <a href="https://www.youtube.com/@BukuResepSatsetRudy">
                  YouTube
                </a>
              </>
            ) : (
              "Resep contoh"
            )}{" "}
            ·{" "}
            <a className="red" href={r.imageSourceUrl}>
              Sumber foto
            </a>
          </div>
          <Link className="primary" href={"/resep/" + r.slug + "/masak"}>
            <Play fill="currentColor" />
            {progress ? "Lanjut" : "Mulai"} Masak
          </Link>
          {bag[r.slug] === scale ? (
            <Link href="/belanja" className="secondary">
              Lihat daftar belanja · {scale * r.serves} porsi
            </Link>
          ) : (
            <button
              className="secondary"
              onClick={() => set({ ...bag, [r.slug]: scale })}
            >
              <ShoppingBasket />
              {bag[r.slug] ? "Perbarui" : "Tambah ke"} daftar belanja ·{" "}
              {scale * r.serves} porsi
            </button>
          )}
        </div>
      </div>
      <div className="split">
        <section className="panel">
          <h2>Bahan</h2>
          <Ingredients r={r} />
          <Link className="red mt-3" href={"/bahan?resep=" + r.slug}>
            Lihat harga bahan →
          </Link>
        </section>
        <section className="stack">
          <h2>Langkah memasak</h2>
          {r.steps.map((s, i) => (
            <p key={i}>
              <strong>
                {i + 1}. {s.title}
              </strong>
              <br />
              {s.text}
            </p>
          ))}
          <div className="tip">
            <strong>Tips anti-gagal</strong>
            <p>{r.tip}</p>
          </div>
          <h3>Rekomendasi wajan</h3>
          <div className="flex flex-wrap gap-2">
            {r.pan.map((i) => (
              <Link className="secondary" key={i} href={"/pan/" + pans[i].slug}>
                {pans[i].name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
export function Shopping() {
  const [bag, set] = useLocal<Basket>("basket", {}),
    [done, check] = useLocal<string[]>("bought", []),
    [status, say] = useState("");
  const groups = recipes
    .filter((r) => bag[r.slug])
    .map((r) => ({
      r,
      lines: r.ingredients.map((x, i) => ({
        id: r.slug + "-" + bag[r.slug] + "-" + i,
        name: x.name,
        text: amount(x, bag[r.slug]) + " " + x.name,
      })),
    }));
  const text = groups
    .map(
      ({ r, lines }) =>
        r.title +
        " · " +
        bag[r.slug] * r.serves +
        " porsi\n" +
        lines
          .map((x) => (done.includes(x.id) ? "[x] " : "[ ] ") + x.text)
          .join("\n"),
    )
    .join("\n\n");
  return (
    <div className="wrap narrow page stack">
      <h1>Daftar Belanja</h1>
      {!groups.length ? (
        <>
          <p>Daftarmu masih kosong. Tambahkan bahan dari halaman resep.</p>
          <Link href="/resep" className="primary">
            Jelajah Resep
          </Link>
        </>
      ) : (
        <>
          {groups.map(({ r, lines }) => (
            <section className="panel" key={r.slug}>
              <div className="row">
                <h3>
                  {r.title} · {bag[r.slug] * r.serves} porsi
                </h3>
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
              {lines.map((x) => (
                <div className="foodRow" key={x.id}>
                  <Food name={x.name} />
                  <label className="line">
                    <input
                      type="checkbox"
                      checked={done.includes(x.id)}
                      onChange={() => {
                        say("");
                        check(toggle(done, x.id));
                      }}
                    />
                    <span>{x.text}</span>
                  </label>
                </div>
              ))}
            </section>
          ))}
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
            {status || "Salin daftar"}
          </button>
          {status === "Salin manual" && (
            <textarea
              aria-label="Isi daftar"
              readOnly
              value={text}
              onFocus={(e) => e.target.select()}
            />
          )}
          <a
            className="primary"
            href={"https://wa.me/?text=" + encodeURIComponent(text)}
          >
            Bagikan via WhatsApp
          </a>
        </>
      )}
    </div>
  );
}
