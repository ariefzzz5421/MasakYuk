import { Home } from "@/library";
import { brand } from "@/data/config";
import { Suspense } from "react";
export const metadata = {
  title: "Beranda · " + brand,
  description: "Temukan inspirasi masakan rumahan hari ini.",
};
export default function Page() {
  return (
    <Suspense fallback={<div className="skeleton" />}>
      <Home />
    </Suspense>
  );
}
