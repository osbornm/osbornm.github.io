import Link from "next/link";
import { SITE_URL } from "@/data/site";

// GitHub Pages serves static HTML. An immediate refresh works without JavaScript.
export default function ClientRedirect({ to }: { to: string }) {
  return (
    <main className="wrap page">
      <link rel="canonical" href={new URL(to, SITE_URL).href} />
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <h1 className="page-title">
        Moved<span>.</span>
      </h1>
      <p className="page-lead break-words">
        This page moved to{" "}
        <Link href={to} className="underline">
          {to}
        </Link>
        .
      </p>
    </main>
  );
}
