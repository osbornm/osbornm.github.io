import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="wrap page">
      <p className="eyebrow">404</p>
      <h1 className="page-title">
        Page not found<span>.</span>
      </h1>
      <Link className="text-link mt-8" href="/">
        <ArrowLeftIcon /> Home
      </Link>
    </main>
  );
}
