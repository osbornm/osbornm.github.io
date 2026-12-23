"use client";

import { ArrowRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { shelfPath } from "@/data/site";
import { Category } from "@/data/types";
import type { Filter, ShelfProps } from "./BooksShell";

function weeksSoFar(year: number) {
  const now = new Date();
  if (year < now.getFullYear()) return 52;
  const elapsed = now.getTime() - new Date(year, 0, 1).getTime();
  return Math.max(1, Math.ceil(elapsed / (7 * 24 * 60 * 60 * 1000)));
}

export default function BooksHeader({
  year,
  years,
  books,
  filter,
  query,
}: ShelfProps & { filter: Filter; query: string }) {
  const pathname = usePathname();
  const categories = [
    { id: "all", label: "All", count: books.length },
    {
      id: "fiction",
      label: Category.Fiction,
      count: books.filter((b) => b.category === Category.Fiction).length,
    },
    {
      id: "nonfiction",
      label: Category.NonFiction,
      count: books.filter((b) => b.category === Category.NonFiction).length,
    },
  ] as const;

  function filterHref(value: Filter) {
    const params = new URLSearchParams(query);
    if (value === "all") params.delete("filter");
    else params.set("filter", value);
    return params.size ? `${pathname}?${params}` : pathname;
  }

  return (
    <header>
      <div className="shelf-heading">
        <h1 className="page-title">
          {year ? "Books" : "All Books"}
          <span>.</span>
          {year && <small> {year}</small>}
        </h1>
        <Link href="/books/collections" className="text-link">
          Collections <ArrowRightIcon />
        </Link>
      </div>
      <p className="page-lead">
        Every year I set a goal for myself to consume, read or listen to, one book a week. I believe
        that it is important to continue to learn and grow and I find reading one of the best ways
        to do that.
      </p>
      <nav aria-label="Reading year" className="shelf-years">
        {[...years, "all" as const].map((y) => (
          <Link
            key={y}
            href={`${shelfPath(y)}${query ? "?" + query : ""}`}
            aria-current={(year ?? "all") === y ? "page" : undefined}
          >
            {y === "all" ? "All years" : y}
          </Link>
        ))}
      </nav>
      <div className="shelf-filters">
        <nav aria-label="Book category">
          {categories.map(({ id, label, count }) => (
            <Link
              key={id}
              href={filterHref(id)}
              scroll={false}
              aria-current={id === filter ? "true" : undefined}
            >
              {label} <span>{count}</span>
            </Link>
          ))}
        </nav>
        <p>
          {year
            ? `${(books.length / weeksSoFar(year)).toFixed(2)} books per week`
            : `${years.length} years`}
        </p>
      </div>
    </header>
  );
}
