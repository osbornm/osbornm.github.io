import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import CuratedEntriesList from "@/components/books/CuratedEntriesList";
import { pageMetadata } from "@/data/seo";
import Bookshelf from "@/data/bookService";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const list = Bookshelf.getCuratedList((await params).slug);
  if (!list) notFound();
  return pageMetadata({
    path: `/books/collections/${list.slug}`,
    title: `${list.title} · Book collections`,
    description: list.description,
  });
}

export default async function CuratedBooksCollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  const list = Bookshelf.getCuratedList(slug);
  if (!list) {
    notFound();
  }

  const entries = await Bookshelf.getCuratedListEntries(slug);
  if (!entries) {
    notFound();
  }

  return (
    <main className="wrap page">
      <Link href="/books/collections" className="text-link back-link">
        <ArrowLeftIcon /> All curated collections
      </Link>
      <h1 className="page-title">
        {list.title}
        <span>.</span>
      </h1>
      <p className="page-lead">{list.description}</p>
      <CuratedEntriesList entries={entries} />
    </main>
  );
}

export function generateStaticParams() {
  return Bookshelf.getCuratedLists().map((list) => ({
    slug: list.slug,
  }));
}
