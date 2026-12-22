import type { Recipe } from "./recipes";
import prices from "./prices.json";
import { foodId } from "./food-id";

// A pack's working weight or volume and approximate conversions for recipe units.
// Ranges use their midpoint. These are cooking assumptions, not exact weights.
type Basis = [number, "g" | "ml", Record<string, number>?];
const basis: Record<string, Basis> = {
  telur: [950, "g", { butir: 60 }],
  desaku: [6, "g", { sdt: 3 }],
  ladaku: [4, "g", { sdt: 2.3 }],
  garam: [250, "g", { sdt: 6 }],
  minyak: [1000, "ml"],
  prei: [1000, "g", { batang: 30 }],
  kangkung: [250, "g", { ikat: 250 }],
  taoge: [250, "g"],
  mie: [200, "g"],
  kol: [500, "g"],
  putih: [1000, "g", { siung: 3 }],
  kecap: [135, "ml"],
  ayam: [850, "g"],
  air: [1500, "ml"],
  kunyit: [90, "g", { sdt: 3 }],
  ketumbar: [72, "g", { sdt: 2 }],
  cabai: [260, "g", { buah: 10 }],
  nasi: [210, "g"],
  daun: [250, "g", { batang: 15 }],
  tempe: [250, "g"],
  merah: [245, "g", { siung: 5 }],
  tepung: [1000, "g"],
  wortel: [500, "g", { buah: 80 }],
  tomat: [1000, "g", { buah: 100 }],
  terasi: [76, "g", { sdt: 5 }],
  gula: [1000, "g", { sdt: 4 }],
  bayam: [240, "g", { ikat: 240 }],
  jagung: [725, "g", { buah: 150 }],
  kentang: [950, "g"],
  seledri: [100, "g", { batang: 5 }],
  goreng: [250, "g", { sdm: 5 }],
  merica: [1000, "g", { sdt: 2.3 }],
};
// Recipe cost uses the standard pack; lite variants are catalog-only so a
// small sachet never skews the per-recipe estimate.
const catalog = new Map(
  prices
    .filter((item) => !("lite" in item && item.lite === true))
    .map((item) => [foodId(item.name), item]),
);
export type Overrides = Record<string, { price: number; pack: number }>;
export function estimate(
  r: Recipe,
  scale: number,
  custom: Overrides,
  sprouts: boolean,
) {
  const lines = r.ingredients.map((item) => {
    const id =
      sprouts && item.name.includes("atau taoge") ? "taoge" : foodId(item.name);
    const product = catalog.get(id);
    const base = basis[id];
    if (!product || !base) return null;
    const [pack, unit, weights] = base;
    const factor =
      weights?.[item.unit] ??
      (unit === "ml"
        ? { ml: 1, sdm: 15, sdt: 5 }[item.unit]
        : item.unit === "gram"
          ? 1
          : undefined);
    if (!factor) return null;
    const used = item.qty * scale * factor;
    const offer = custom[id] ?? { price: product.price, pack };
    if (!(offer.pack > 0 && offer.price >= 0)) return null;
    const cost = (used * offer.price) / offer.pack;
    return { item, id, product, used, unit, offer, pack, cost };
  });
  const total = lines.reduce((sum, x) => sum + (x?.cost ?? 0), 0);
  return {
    lines,
    total,
    each: total / (r.serves * scale),
    missing: lines.filter((x) => !x).length,
  };
}
