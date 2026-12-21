import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import "./style.css";
import { Header } from "@/shared";
import { base, brand } from "@/data/config";
export const metadata = {
  metadataBase: new URL(base),
  title: brand,
  description: "Resep rumahan interaktif dan panduan wajan Indonesia.",
  openGraph: { images: ["/4.webp"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
