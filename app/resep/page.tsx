import { Library } from "@/library";
import { brand } from "@/data/config";
import { Suspense } from "react";
export const metadata = {
  title: "Jelajah Resep · " + brand,
  description: "Pilih resep berdasarkan bahan, waktu dan wajan.",
};
export default function Page() {
  return (
    <Suspense fallback={<div className="skeleton" />}>
      <Library />
    </Suspense>
  );
}
