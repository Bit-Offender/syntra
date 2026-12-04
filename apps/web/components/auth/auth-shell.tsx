import Link from "next/link";

import { BoardPreview } from "@/components/marketing/board-preview";

// Shared layout for sign-in and sign-up:
// large screens get two halves, small screens get only the form.
export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="dark grid min-h-screen bg-slate-950 text-foreground lg:grid-cols-2">
      {/* Left half: hidden until the "lg" breakpoint */}
      <section className="hidden flex-col justify-between gap-10 bg-linear-to-br from-indigo-950 via-slate-900 to-teal-950 p-12 lg:flex">
        <Link href="/" className="text-xl font-semibold tracking-tight">
          syntra
        </Link>

        <div className="flex flex-col gap-8">
          <h2 className="max-w-md text-4xl font-semibold tracking-tight">
            A calm place to keep your team&apos;s work moving.
          </h2>
          <BoardPreview />
        </div>

        <p className="text-sm text-slate-400">
          Boards, issues and comments in one place.
        </p>
      </section>

      {/* Right half: the form */}
      <section className="relative flex items-center justify-center overflow-hidden px-4 py-10">
        <div className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative flex w-full max-w-sm flex-col gap-6">
          {/* The brand link for small screens, where the left half is hidden */}
          <Link
            href="/"
            className="text-center text-xl font-semibold tracking-tight lg:hidden"
          >
            syntra
          </Link>
          {children}
        </div>
      </section>
    </main>
  );
}
