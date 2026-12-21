import { Guide } from "@/guide";
import { brand } from "@/data/config";
import { Suspense } from "react";
export const metadata = {
  title: "Panduan Wajan · " + brand,
  description: "Kenali bahan, perawatan dan harga wajan di Indonesia.",
};
export default function Page() {
  return (
    <Suspense fallback={<div className="skeleton" />}>
      <Guide />
    </Suspense>
  );
}
