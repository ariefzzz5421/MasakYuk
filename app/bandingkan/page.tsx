import { Compare } from "@/guide";
import { brand } from "@/data/config";
import { Suspense } from "react";
export const metadata = {
  title: "Bandingkan Wajan · " + brand,
  description: "Bandingkan harga dan kegunaan hingga tiga wajan.",
};
export default function Page() {
  return (
    <Suspense fallback={<div className="skeleton" />}>
      <Compare />
    </Suspense>
  );
}
