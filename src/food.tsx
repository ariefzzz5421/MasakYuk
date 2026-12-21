"use client";
import { useRef, useState } from "react";
import { X, ZoomIn } from "lucide-react";
const icons: Record<string, string> = {
  Telur: "telur",
  Taoge: "taoge",
  Desaku: "desaku",
  Ladaku: "ladaku",
  Garam: "garam",
  Minyak: "minyak",
  "Bawang prei": "prei",
  Kangkung: "kangkung",
  Mie: "mie",
  Kol: "kol",
  "Bawang putih": "putih",
  Kecap: "kecap",
  Ayam: "ayam",
  Air: "air",
  Kunyit: "kunyit",
  Ketumbar: "ketumbar",
  Cabai: "cabai",
  Nasi: "nasi",
  "Daun bawang": "daun",
  Tempe: "tempe",
  "Bawang merah": "merah",
  Tepung: "tepung",
  Wortel: "wortel",
  Tomat: "tomat",
  Terasi: "terasi",
  Gula: "gula",
  Bayam: "bayam",
  Jagung: "jagung",
  Kentang: "kentang",
  Seledri: "seledri",
  "Bawang goreng": "goreng",
  Merica: "merica",
};
const sources: Record<string, string> = {
  ladaku:
    "https://shopee.co.id/LADA-MERICA-BUBUK-4-GRAM-RENCENG-12-PCS-i.512480138.10972902429",
  desaku: "https://www.ebay.com/itm/405846162276",
};
export function foodId(name: string) {
  return (
    icons[name.split(" ").slice(0, 2).join(" ")] || icons[name.split(" ")[0]]
  );
}
export function Food({ name }: { name: string }) {
  const id = foodId(name);
  const source = sources[id],
    dialog = useRef<HTMLDialogElement>(null);
  const [opened, show] = useState(false);
  if (!id) return null;
  const src = "/bahan/" + id + (source ? ".webp" : ".svg");
  if (!source)
    return (
      <img
        className="food"
        width="44"
        height="44"
        loading="lazy"
        alt=""
        src={src}
      />
    );
  return (
    <>
      <button
        className="pack"
        aria-label={"Perbesar kemasan " + name}
        onClick={() => {
          show(true);
          dialog.current?.showModal();
        }}
      >
        <img className="food" width="44" height="44" alt="" src={src} />
        <ZoomIn size={14} />
      </button>
      <dialog
        ref={dialog}
        className="preview"
        onClose={() => show(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="row">
          <h3>{name}</h3>
          <button
            aria-label="Tutup foto"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        {opened && <img src={src} alt={"Kemasan " + name} />}
        <a className="red" href={source} target="_blank" rel="noreferrer">
          Sumber foto ↗
        </a>
      </dialog>
    </>
  );
}
