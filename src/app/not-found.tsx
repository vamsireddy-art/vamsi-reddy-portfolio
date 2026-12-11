import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg-primary px-4 text-center">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-gold-hover">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-navy-deep sm:text-5xl">
        Lost in the codebase.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-text-secondary sm:text-base">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gold-primary px-5 py-3 text-sm font-semibold text-white shadow-md shadow-gold-primary/20 transition-colors hover:bg-gold-hover"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Portfolio
      </Link>
    </main>
  );
}
