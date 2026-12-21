import { PanPage } from "@/guide";
import { pans as items } from "@/data/pans";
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
    title: "" + r.name + " · " + brand,
    description: r.best,
    openGraph: { images: [r.image] },
  };
}
export default async function Page(p: Props) {
  const r = await find(p);
  return (
    <>
      <PanPage r={r} />
    </>
  );
}
