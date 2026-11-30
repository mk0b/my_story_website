import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-start justify-center gap-6 px-6">
      <p className="font-mono text-sm text-terracotta">404</p>
      <h1 className="text-4xl font-bold">This page wandered off.</h1>
      <p className="text-muted">The page you’re looking for doesn’t exist or has moved.</p>
      <Link
        href="/"
        className="rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-white transition hover:bg-navy-light"
      >
        Back home
      </Link>
    </main>
  );
}
