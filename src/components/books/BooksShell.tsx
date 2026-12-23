"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import BookList from "./BookList";
import BooksHeader from "./header";
import { Book, Category } from "@/data/types";

export type Filter = "all" | "fiction" | "nonfiction";
export type ShelfProps = { books: Book[]; year?: number; years: number[] };

function Shelf({ query = "", ...props }: ShelfProps & { query?: string }) {
  const value = new URLSearchParams(query).get("filter");
  const filter = value === "fiction" || value === "nonfiction" ? value : "all";
  const category = filter === "fiction" ? Category.Fiction : Category.NonFiction;
  const books =
    filter === "all" ? props.books : props.books.filter((book) => book.category === category);

  return (
    <main className="wrap page">
      <BooksHeader {...props} filter={filter} query={query} />
      <BookList books={books} />
    </main>
  );
}

function FilteredShelf(props: ShelfProps) {
  const searchParams = useSearchParams();
  return <Shelf {...props} query={searchParams.toString()} />;
}

export default function BooksShell(props: ShelfProps) {
  // Include a readable, navigable shelf in the static export before the browser resolves filters.
  return (
    <Suspense fallback={<Shelf {...props} />}>
      <FilteredShelf {...props} />
    </Suspense>
  );
}
