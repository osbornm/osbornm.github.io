import Link from "next/link";
import type { CuratedListEntry } from "@/data/bookService";
import type { Book } from "@/data/types";
import BookCard, { BookCover } from "./BookCard";

function SeriesCard({ series, books }: { series: string; books: Book[] }) {
  const covers = [
    ...books.filter((book) => book.image),
    ...books.filter((book) => !book.image),
  ].slice(0, 3);
  const previewTitles = books.slice(0, 3).map((book) => book.title);

  return (
    <article className="book-card">
      <div className="cover-stack" aria-hidden="true">
        {covers.map((book) => (
          <BookCover key={book.slug} book={book} />
        ))}
        {!covers.length && <div className="cover-fallback">No covers</div>}
      </div>
      <h2>{series}</h2>
      <p>
        Series · {books.length} {books.length === 1 ? "book" : "books"}
      </p>
      {books.length ? (
        <details>
          <summary>View all books</summary>
          <ul>
            {books.map((book) => (
              <li key={book.slug}>
                <Link href={`/books/${book.slug}`}>{book.title}</Link>
              </li>
            ))}
          </ul>
        </details>
      ) : (
        <p>No matching books found</p>
      )}
      {previewTitles.length > 0 && (
        <p className="series-preview">Includes {previewTitles.join(" • ")}</p>
      )}
    </article>
  );
}

export default function CuratedEntriesList({ entries }: { entries: Array<CuratedListEntry> }) {
  if (!entries.length) {
    return <p className="mt-10 muted">Currently nothing on the shelf</p>;
  }

  return (
    <div className="book-grid">
      {entries.map((entry) =>
        entry.kind === "book" ? (
          <BookCard key={entry.key} book={entry.book} />
        ) : (
          <SeriesCard key={entry.key} series={entry.series} books={entry.books} />
        ),
      )}
    </div>
  );
}
