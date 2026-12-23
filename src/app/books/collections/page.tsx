import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { pageMetadata } from "@/data/seo";
import Bookshelf from "@/data/bookService";
import Link from "next/link";

export const metadata = pageMetadata({
  path: "/books/collections",
  title: "Curated Collections",
  description:
    "Explore Matthew Osborn’s curated reading lists, including favorite books and series from across the years.",
});

export default function BooksCollectionsPage() {
  const lists = Bookshelf.getCuratedLists();

  return (
    <main className="wrap page">
      <Link href="/books" className="text-link back-link">
        <ArrowLeftIcon /> Books
      </Link>
      <h1 className="page-title">
        Curated Collections<span>.</span>
      </h1>
      <p className="page-lead">Focused collections of books that are easy to share and revisit.</p>

      <div className="divided-list">
        {lists.map((list) => (
          <Link
            key={list.slug}
            href={`/books/collections/${list.slug}`}
            className="list-link collection-link"
          >
            <div>
              <h2>{list.title}</h2>
              <p>{list.description}</p>
            </div>
            <ArrowRightIcon />
          </Link>
        ))}
      </div>
    </main>
  );
}
