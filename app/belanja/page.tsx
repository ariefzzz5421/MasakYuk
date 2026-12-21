import { Shopping } from "@/shopping";
import { brand } from "@/data/config";
import { Suspense } from "react";
export const metadata = {
  title: "Daftar Belanja · " + brand,
  description: "Catat dan bagikan bahan masakan pilihanmu.",
};
export default function Page() {
  return (
    <Suspense fallback={<div className="skeleton" />}>
      <Shopping />
    </Suspense>
  );
}
