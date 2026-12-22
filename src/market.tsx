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
// Lite commerce chip: small store logo + name, for ingredient breakdowns.
export function MarketLite({
  store,
  url,
  label,
}: {
  store: string;
  url: string;
  label?: string;
}) {
  return (
    <a
      className="marketLite"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={(label || store) + " di " + store}
    >
      <img alt="" width={18} height={18} src={"/toko/" + store + ".png"} />
      {label || store}
    </a>
  );
}
// Shopee has no verified price snapshot here, so this is a search link,
// labelled as such, never presented as a checked price.
export function shopeeSearchUrl(name: string) {
  return "https://shopee.co.id/search?keyword=" + encodeURIComponent(name);
}
