import Link from "next/link";
import type { Book } from "@/data/types";
import CoverImage from "./CoverImage";

export function BookCover({ book, decorative = false }: { book: Book; decorative?: boolean }) {
  return (
    <div className="book-cover">
      <CoverImage
        src={book.image}
        alt={decorative ? "" : `Cover of ${book.title}`}
        fallbackText="No cover art available"
        fallbackClassName="cover-fallback"
      />
    </div>
  );
}

export default function BookCard({
  book,
  id,
  active,
  showYear,
}: {
  book: Book;
  id?: string;
  active?: boolean;
  showYear?: boolean;
}) {
  return (
    <article id={id} className="book-card" data-active={active || undefined}>
      <Link href={`/books/${book.slug}`}>
        <BookCover book={book} decorative />
        <h2>{book.title}</h2>
        {book.author && <p>{book.author}</p>}
        <p className="book-meta">
          {book.category}
          {showYear && (
            <>
              {" "}
              · <span className="sr-only">Year read </span>
              {book.year}
            </>
          )}
        </p>
      </Link>
    </article>
  );
}
