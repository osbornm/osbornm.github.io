"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { SITE_NAME } from "@/data/site";

const sections = [
  ["/", "Home"],
  ["/about", "About"],
  ["/blog", "Blog"],
  ["/books", "Books"],
  ["/talks", "Talks"],
] as const;

export default function Navigation() {
  const path = usePathname();

  return (
    <header className="wrap masthead">
      <Link href="/" aria-label={`${SITE_NAME} home`} className="wordmark">
        <svg viewBox="0 0 38 30" aria-hidden="true" fill="currentColor">
          <path d="M1 26V9h5V4h6V1h6v5h3V1h6v3h5v5h5v17h-8V11h-6v15h-8V11H9v15Z" />
        </svg>
        osbornm
      </Link>
      <nav aria-label="Main">
        {sections.map(([href, name]) => (
          <Link
            key={href}
            href={href}
            aria-current={
              path === href ? "page" : path.startsWith(href + "/") ? "location" : undefined
            }
          >
            {name}
          </Link>
        ))}
      </nav>
      <a className="action capital" href="https://osborncap.com">
        Osborn Capital <ArrowUpRightIcon />
      </a>
    </header>
  );
}
