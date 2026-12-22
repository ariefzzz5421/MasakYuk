import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import "./style.css";
import { Header } from "@/shared";
import { SiteIntro } from "@/site-intro";
import { base, brand } from "@/data/config";
export const metadata = {
  metadataBase: new URL(base),
  title: brand,
  description: "Resep rumahan interaktif dan panduan wajan Indonesia.",
  openGraph: { images: ["/4.webp"] },
};
// Pre-paint intro gate: decide before first paint so returning visitors and
// reduced-motion users never see the doors, and fresh sessions never flash
// the page first. ?intro=replay forces one replay.
const introGate = `try{var q=new URLSearchParams(location.search);document.documentElement.dataset.intro=(q.get("intro")==="replay"||(!sessionStorage.getItem("masakyuk-intro-seen")&&!matchMedia("(prefers-reduced-motion: reduce)").matches))?"play":"skip"}catch(e){document.documentElement.dataset.intro="skip"}`;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGate }} />
        <noscript>
          <style>{".siteIntro{display:none!important}"}</style>
        </noscript>
      </head>
      <body>
        <SiteIntro />
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
