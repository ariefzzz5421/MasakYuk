import { ArrowUpRight } from "lucide-react";
export function Market({
  store,
  url,
  seller,
}: {
  store: string;
  url: string;
  seller?: string;
}) {
  return (
    <a
      className="market"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        "Lihat sumber harga di " + store + (seller ? " · " + seller : "")
      }
    >
      <img alt="" width={26} height={26} src={"/toko/" + store + ".png"} />
      <span>
        {store}
        {seller && <small>{seller}</small>}
      </span>
      <ArrowUpRight aria-hidden size={17} />
    </a>
  );
}
export function dateID(date: string) {
  return new Date(date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
