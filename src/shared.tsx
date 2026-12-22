"use client";
import { useSyncExternalStore, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bookmark,
  ChefHat,
  ShoppingBasket,
  Menu,
  X,
  Clock3,
  UsersRound,
  ChartNoAxesColumnIncreasing,
  House,
  BookOpen,
  Carrot,
  CookingPot,
} from "lucide-react";
import { brand } from "./data/config";
import type { Recipe } from "./data/recipes";
function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  return () => window.removeEventListener("storage", cb);
}
const memory = new Map<string, string>();
export function useLocal<T>(key: string, initial: T): [T, (v: T) => void] {
  key = "masakyuk:" + key;
  const raw = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return memory.get(key) ?? localStorage.getItem(key);
      } catch {
        return memory.get(key) ?? null;
      }
    },
    () => null,
  );
  let value = initial;
  try {
    if (raw) value = JSON.parse(raw);
  } catch {}
  return [
    value,
    (v) => {
      const s = JSON.stringify(v);
      try {
        localStorage.setItem(key, s);
        memory.delete(key);
      } catch {
        memory.set(key, s);
      }
      window.dispatchEvent(new Event("storage"));
    },
  ];
}
export type Basket = Record<string, number>;
export function Header() {
  const path = usePathname(),
    [open, set] = useState(false),
    [bag] = useLocal<Basket>("basket", {});
  if (path.endsWith("/masak")) return null;
  return (
    <header>
      <div className="wrap row">
        <Link className="logo" href="/" onClick={() => set(false)}>
          <ChefHat size={36} strokeWidth={2.4} />
          <span>{brand}</span>
        </Link>
        <nav className={open ? "open" : ""}>
          {(
            [
              ["/", "Beranda", House],
              ["/resep", "Jelajah Resep", BookOpen],
              ["/bahan", "Bahan", Carrot],
              ["/pan", "Panduan Wajan", CookingPot],
            ] as const
          ).map(([url, label, Icon]) => (
            <Link
              key={url}
              onClick={() => set(false)}
              className={
                (
                  url === "/"
                    ? path === "/"
                    : path.startsWith(url) ||
                      (url === "/pan" && path === "/bandingkan")
                )
                  ? "active"
                  : ""
              }
              href={url}
            >
              <Icon size={19} strokeWidth={2.3} aria-hidden="true" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="row gap-2">
          <Link
            onClick={() => set(false)}
            className="saved"
            href="/resep?simpan=1"
            aria-label="Tersimpan"
          >
            <Bookmark />
            <span>Tersimpan</span>
          </Link>
          <Link
            onClick={() => set(false)}
            className="basket"
            aria-label="Daftar belanja"
            href="/belanja"
          >
            <ShoppingBasket />
            {!!Object.keys(bag).length && <b>{Object.keys(bag).length}</b>}
          </Link>
          <button
            className="mobile"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => set(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
export const toggle = <T,>(a: T[], v: T) =>
  a.includes(v) ? a.filter((x) => x !== v) : [...a, v];
export function Save({ r }: { r: Recipe }) {
  const [list, set] = useLocal<string[]>("saved", []),
    on = list.includes(r.slug);
  return (
    <button
      aria-label={(on ? "Hapus dari tersimpan " : "Simpan ") + r.title}
      aria-pressed={on}
      className="save"
      onClick={() => set(toggle(list, r.slug))}
    >
      <Bookmark fill={on ? "currentColor" : "none"} />
    </button>
  );
}
export function Meta({ r }: { r: Recipe }) {
  return (
    <div className="meta">
      <span>
        <Clock3 />
        {r.time} menit
      </span>
      <span>
        <UsersRound />
        {r.serves} porsi
      </span>
      <span>
        <ChartNoAxesColumnIncreasing />
        {r.level}
      </span>
    </div>
  );
}
