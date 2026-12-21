import { Cook } from "@/cook";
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
    title: "Masak · " + r.title + " · " + brand,
    description: r.description,
    openGraph: { images: [r.image] },
  };
}
export default async function Page(p: Props) {
  const r = await find(p);
  return (
    <>
      <Cook r={r} />
    </>
  );
}
