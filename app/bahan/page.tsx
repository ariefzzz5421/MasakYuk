import { brand } from "@/data/config";
import { Suspense } from "react";
import { Prices } from "@/prices";
export const metadata = {
  title: "Bahan · " + brand,
  description:
    "Cari harga bahan masakan per kemasan dan lihat sumbernya untuk setiap resep.",
};
export default function Page() {
  return (
    <div className="wrap page pantry">
      <h1>Bahan</h1>
      <p>
        Harga per kemasan dari Blibli, Tokopedia, dan Shopee, termasuk
        kemasan kecil dan sachet buat yang masaknya sedikit. Harga bisa
        berubah sesuai toko, wilayah, dan promo. Ongkir belum termasuk.
      </p>
      <Suspense
        fallback={
          <div className="skeleton" role="status" aria-label="Memuat harga" />
        }
      >
        <Prices />
      </Suspense>
    </div>
  );
}
