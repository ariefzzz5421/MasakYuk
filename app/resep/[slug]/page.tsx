import { Detail } from "@/detail";
import { recipes as items, amount } from "@/data/recipes";
import { brand, base } from "@/data/config";
import { notFound } from "next/navigation";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return items.map(({ slug }) => ({ slug }));
}
async function find({ params }: Props) {
  const { slug } = await params;
  return items.find((i) => i.slug === slug) ?? notFound();
}
export async function generateMetadata(p: Props) {
  const r = await find(p);
  return {
    title: "" + r.title + " · " + brand,
    description: r.description,
    openGraph: { images: [r.image] },
  };
}
export default async function Page(p: Props) {
  const r = await find(p);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Recipe",
            name: r.title,
            description: r.description,
            image: base + r.image,
            totalTime: "PT" + r.time + "M",
            recipeYield: r.serves + " porsi",
            recipeIngredient: r.ingredients.map(
              (x) => amount(x, 1) + " " + x.name,
            ),
            recipeInstructions: r.steps.map((s) => ({
              "@type": "HowToStep",
              text: s.text,
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Detail r={r} />
    </>
  );
}
