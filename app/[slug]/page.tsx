import { notFound } from "next/navigation";
import PdfPageViewer from "../../components/PdfPageViewer";
import siteMap from "../../site-map.json";

type Entry = [string, string, string];
const entries = siteMap as Entry[];

export function generateStaticParams() {
  return entries.filter(([slug]) => slug !== "home").map(([slug]) => ({ slug }));
}

export default function SlugPage({ params }: { params: { slug: string } }) {
  const match = entries.find(([slug]) => slug === params.slug);
  if (!match) return notFound();
  const [, file, title] = match;
  return <PdfPageViewer src={`/mockups/${file}`} title={title} />;
}
