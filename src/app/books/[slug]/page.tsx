import { existsSync } from "node:fs";
import { pageMetadata } from "@/data/seo";
import { shelfPath, SITE_NAME, SITE_URL } from "@/data/site";
import JsonLd from "@/components/JsonLd";
import Bookshelf from "@/data/bookService";
import BooksShell from "@/components/books/BooksShell";
import { BookCover } from "@/components/books/BookCard";
import { ArrowLeftIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import CopyBookLink from "@/components/books/CopyBookLink";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ slug: string }> };

const bookUrl = (slug: string) => `${SITE_URL}/books/${slug}`;
const isYear = (slug: string) => Bookshelf.getYearList().some((year) => year.toString() === slug);

export default async function BookPage({ params }: PageProps) {
  const { slug } = await params;

  if (isYear(slug)) {
    const books = await Bookshelf.getYearWithOpenLibrary(slug);
    return <BooksShell books={books} year={Number(slug)} years={Bookshelf.getYearList()} />;
  }

  const details = await Bookshelf.getBookWithOpenLibrary(slug);
  if (!details) {
    notFound();
  }
  const { book, yearsRead } = details;
  const externalHref = book.openLibraryHref ?? book.href ?? book.synopsis?.sourceUrl;

  const bookJsonLd = {
    "@type": "Book",
    name: book.title,
    ...(book.author ? { author: { "@type": "Person", name: book.author } } : {}),
    url: bookUrl(book.slug),
    ...(book.image ? { image: new URL(book.image, SITE_URL).toString() } : {}),
    ...(book.isbn13 || book.isbn ? { isbn: book.isbn13 ?? book.isbn } : {}),
    description: book.synopsis?.text?.replace(/\s+/g, " ").trim(),
  };

  return (
    <main className="wrap page">
      <JsonLd data={bookJsonLd} />
      <Link href="/books/all" className="text-link back-link">
        <ArrowLeftIcon /> All books
      </Link>

      <article className="book-detail">
        <BookCover book={book} />
        <div className="min-w-0">
          <p className="eyebrow">
            {book.category} · {yearsRead.length === 1 ? "Year read" : "Years read"}{" "}
            {yearsRead.join(", ")}
          </p>
          <h1 className="display-title mt-4">{book.title}</h1>
          {book.author && <p className="page-lead">{book.author}</p>}
          <div className="mt-6 flex flex-wrap items-start gap-4">
            <CopyBookLink url={bookUrl(book.slug)} />
            <a
              href={
                externalHref ?? `https://openlibrary.org/search?q=${encodeURIComponent(book.title)}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="action"
            >
              {externalHref ? "View book details" : "Find this book"} <ArrowUpRightIcon />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <section
            aria-labelledby="synopsis-heading"
            className="mt-9 border-t border-[var(--line)] pt-7"
          >
            <h2 id="synopsis-heading" className="text-xl tracking-tight font-semibold">
              About the book
            </h2>
            {book.synopsis ? (
              <>
                <p className="mt-4 whitespace-pre-line break-words leading-7 muted">
                  {book.synopsis.text}
                </p>
                <p className="mt-4 text-sm text-gray-400">
                  Synopsis source:{" "}
                  <a
                    href={book.synopsis.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    {book.synopsis.sourceName ??
                      (book.synopsis.sourceUrl.startsWith("https://openlibrary.org/")
                        ? "Open Library"
                        : "Google Books")}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </p>
              </>
            ) : (
              <p className="mt-4 text-gray-400">Synopsis unavailable.</p>
            )}
          </section>
        </div>
      </article>
    </main>
  );
}

export const dynamicParams = false;

export function generateStaticParams() {
  return [...Bookshelf.getYearList().map(String), ...Bookshelf.getBookSlugs()].map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (isYear(slug)) {
    // /books mirrors the current year's shelf. Keep the year URL usable as a permalink.
    return pageMetadata({
      path: shelfPath(Number(slug)),
      title: `Books from ${slug}`,
      description: `Books Matthew Osborn read in ${slug}, with covers and links from the personal bookshelf.`,
    });
  }

  const details = await Bookshelf.getBookWithOpenLibrary(slug);
  if (!details) {
    notFound();
  }
  const { book } = details;
  const summary =
    book.synopsis?.text.replace(/\s+/g, " ").trim() ??
    `${book.title}${book.author ? ` by ${book.author}` : ""}. From ${SITE_NAME}'s bookshelf.`;
  const description = summary.length > 160 ? `${summary.slice(0, 157).trimEnd()}...` : summary;
  // Use the square share image when available, otherwise use the book's actual cover.
  const sharePath = `/img/book-share/${slug}.jpg`;
  const alt = `Cover of ${book.title}`;
  const image = existsSync(`public${sharePath}`)
    ? { url: `${SITE_URL}${sharePath}?v=20260917`, alt, width: 600, height: 600 }
    : book.image
      ? { url: new URL(book.image, SITE_URL).href, alt }
      : undefined;

  return pageMetadata({ path: `/books/${slug}`, title: book.title, description, image });
}
