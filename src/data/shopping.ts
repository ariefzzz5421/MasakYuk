import { estimate, type Overrides } from "./cost";
import { quantity, type Recipe } from "./recipes";

type Part = {
  key: string;
  title: string;
  qty: number;
  unit: string;
  used: number;
  checked: boolean;
};
type Group = {
  id: string;
  name: string;
  parts: Part[];
  unit: string;
  pack: number;
  price: number;
  size: string;
};

export function shoppingList(
  dishes: { r: Recipe; scale: number; sprouts: boolean }[],
  custom: Overrides,
  done: string[],
) {
  const groups = new Map<string, Group>();
  for (const { r, scale, sprouts } of dishes) {
    const { lines } = estimate(r, scale, custom, sprouts);
    lines.forEach((line, i) => {
      const item = r.ingredients[i];
      const id = line?.id ?? r.slug + "-" + i;
      const key =
        r.slug + "-" + scale + "-" + i + (id === "taoge" ? "-taoge" : "");
      const group = groups.get(id) ?? {
        id,
        name: id === "telur" ? "Telur" : (line?.product.name ?? item.name),
        parts: [] as Part[],
        unit: line?.unit ?? item.unit,
        pack: line?.offer.pack ?? 0,
        price: line?.offer.price ?? 0,
        size:
          custom[id] && line
            ? line.offer.pack.toLocaleString("id-ID") +
              " " +
              line.unit +
              " · harga sendiri"
            : (line?.product.size ?? ""),
      };
      group.parts.push({
        key,
        title: r.title,
        qty: item.qty * scale,
        unit: item.unit,
        used: line?.used ?? item.qty * scale,
        checked: done.includes(key),
      });
      groups.set(id, group);
    });
  }
  const rows = Array.from(groups.values(), (group) => {
    const { parts, pack, price } = group;
    // Sum in the same unit before rounding up to a whole package.
    const used = parts.reduce((sum, p) => sum + p.used, 0);
    const needed = parts.reduce((sum, p) => sum + (p.checked ? 0 : p.used), 0);
    const packages = (n: number) =>
      pack ? Math.ceil(Math.round(n * 10000) / Math.round(pack * 10000)) : 0;
    const count = packages(used),
      left = packages(needed);
    const unit = parts[0].unit;
    const amount = parts.every((p) => p.unit === unit)
      ? quantity(parts.reduce((sum, p) => sum + p.qty, 0)) + " " + unit
      : used.toLocaleString("id-ID") + " " + group.unit;
    return {
      ...group,
      count,
      left,
      amount,
      checked: needed === 0,
      partial: needed > 0 && needed < used,
      subtotal: count * price,
      remaining: left * price,
    };
  });
  return {
    rows,
    total: rows.reduce((s, x) => s + x.subtotal, 0),
    remaining: rows.reduce((s, x) => s + x.remaining, 0),
    missing: rows.some((x) => !x.pack),
  };
}
