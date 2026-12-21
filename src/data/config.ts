import images from "./images.json";
export const brand = "MasakYuk";
export const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export function photo(i: number) {
  return {
    image: "/" + i + ".webp",
    imageSourceUrl: images[String(i) as keyof typeof images][0],
  };
}
