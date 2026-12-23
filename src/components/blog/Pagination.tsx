import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";

export function Pagination({
  currentPage,
  totalPages,
}: {
  currentPage: number;
  totalPages: number;
}) {
  return (
    <nav
      aria-label="Blog pages"
      className="flex items-center justify-between gap-3 border-t border-[var(--line)] pt-6"
    >
      {currentPage > 1 ? (
        <Link
          aria-label="Previous page"
          className="action"
          href={currentPage === 2 ? "/blog" : `/blog/${currentPage - 1}`}
        >
          <ArrowLeftIcon />
        </Link>
      ) : (
        <span className="action opacity-40">
          <ArrowLeftIcon />
        </span>
      )}
      <p className="eyebrow muted">
        Page {currentPage} of {totalPages}
      </p>
      {currentPage < totalPages ? (
        <Link aria-label="Next page" className="action" href={`/blog/${currentPage + 1}`}>
          <ArrowRightIcon />
        </Link>
      ) : (
        <span className="action opacity-40">
          <ArrowRightIcon />
        </span>
      )}
    </nav>
  );
}
