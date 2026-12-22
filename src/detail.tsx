"use client";
import { Cost } from "./cost";

import Link from "next/link";
import Image from "next/image";

import { Play, ShoppingBasket, ArrowLeft } from "lucide-react";
import { Recipe } from "./data/recipes";
import { pans } from "./data/pans";
import { Meta, Save, useLocal, Basket } from "./shared";
import { Ingredients } from "./ingredients";
import { InstagramIcon } from "./instagram-icon";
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
          <Meta r={{ ...r, serves: r.serves * scale }} />
          <p>{r.description}</p>
          <div>Anggaran · {r.budget}</div>
          <Cost r={r} scale={scale} />
          <div className="credit">
            {r.source ? (
              <>
                <a
                  className="creditLink"
                  href={r.source}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Lihat resep asli di Instagram @resepsatset_rudy"
                >
                  <InstagramIcon size={22} />
                  <span>
                    {r.imageSourceUrl === r.source
                      ? "Resep & foto: "
                      : "Inspirasi resep: "}
                    <strong>@resepsatset_rudy</strong>
                  </span>
                </a>
                <a
                  className="red"
                  href="https://www.instagram.com/resepsatset_rudy"
                  target="_blank"
                  rel="noreferrer"
                >
                  Profil Instagram ↗
                </a>
              </>
            ) : (
              "Resep contoh"
            )}
            {r.imageSourceUrl !== r.source && (
              <a className="red" href={r.imageSourceUrl}>
                Sumber foto
              </a>
            )}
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
          <Cost r={r} scale={scale} compact />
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
