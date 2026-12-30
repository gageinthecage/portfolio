import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pages } from "@/content/pages";
import { pagesFor } from "@/content/work";

// Only pages that are ready exist here. Everything else is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => pagesFor("research").map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return pagesFor("research").find((w) => w.slug === slug);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const w = await find(props);
  return w ? { title: w.name, description: w.what } : {};
}

export default async function Page(props: Props) {
  const w = await find(props);
  if (!w) notFound();
  const Body = pages[w.slug];
  if (!Body) throw new Error(`"${w.slug}" is marked live but has no page in src/content/pages`);
  return <Body />;
}
