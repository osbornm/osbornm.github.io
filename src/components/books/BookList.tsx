"use client";

import { Book } from "@/data/types";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import BookCard from "./BookCard";

function toSlug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeIsbn(value?: string) {
  if (!value) {
    return undefined;
  }
  const normalized = value.replace(/[^0-9Xx]/g, "").toLowerCase();
  if (normalized.length === 10 || normalized.length === 13) {
    return normalized;
  }
  return undefined;
}

const BookList = ({ books = [] }: { books: Array<Book> }) => {
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState("");
  const isAllPage = pathname === "/books/all";

  useEffect(() => {
    const updateHash = () => {
      const hash = window.location.hash;
      setActiveHash(hash);
      if (hash.startsWith("#book-")) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" });
      }
    };

    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, [books]);

  if (!books.length) return <p className="mt-10 muted">Currently nothing on the shelf</p>;
  const seenIds = new Set<string>();
  return (
    <div className="book-grid">
      {books.map((book) => {
        const bookIsbn = normalizeIsbn(book.isbn13 ?? book.isbn);
        const fragment =
          book.legacyFragmentId ??
          (bookIsbn ? `book-${bookIsbn}` : `book-${toSlug(`${book.year}-${book.title}`)}`);
        // Keep the shared ISBN link pointing to the most recent read.
        const id = seenIds.has(fragment) ? `${fragment}-${book.year}` : fragment;
        seenIds.add(id);
        return (
          <BookCard
            key={id}
            id={id}
            active={activeHash === `#${id}`}
            book={book}
            showYear={isAllPage}
          />
        );
      })}
    </div>
  );
};

export default BookList;
