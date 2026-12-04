import Link from "next/link";

import { BoardPreview } from "@/components/marketing/board-preview";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { auth } from "@/lib/auth/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

const features = [
  {
    title: "Organisations",
    text: "Group your people and their boards in one shared space.",
  },
  {
    title: "Boards and sections",
    text: "Shape each board around the way your team works.",
  },
  {
    title: "Issues and comments",
    text: "Track every task and keep the discussion next to it.",
  },
];

export default async function Home() {
  const { data: session, error } = await auth.getSession({
    query: { disableRefresh: "true" },
  });
  const user = session?.user;

  if (error) {
    console.error(error);
    throw new Error("Could not load your session.");
  }

  if (user) {
    redirect("/orgs");
  }

  return (
    <main className="dark relative min-h-screen overflow-hidden bg-slate-950 text-foreground">
      {/* Soft background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -right-40 size-96 rounded-full bg-teal-400/10 blur-3xl" />

      <div className="relative mx-auto flex max-w-5xl flex-col gap-20 px-6 py-6">
        {/* Navigation */}
        <nav className="flex items-center justify-between">
          <span className="text-xl font-semibold tracking-tight">syntra</span>
          <div className="flex items-center gap-2">
            <Link
              href="/auth/sign-in"
              className={buttonVariants({ variant: "ghost" })}
            >
              Sign in
            </Link>
            <Link
              href="/auth/sign-up"
              className={cn(
                buttonVariants(),
                "bg-indigo-500 text-white hover:bg-indigo-400",
              )}
            >
              Sign up
            </Link>
          </div>
        </nav>

        {/* Hero */}
        <section className="flex flex-col items-center gap-6 text-center">
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">
            Plan your work,{" "}
            <span className="bg-linear-to-r from-indigo-300 to-teal-200 bg-clip-text text-transparent">
              without the noise
            </span>
          </h1>
          <p className="max-w-xl text-lg text-slate-400">
            Syntra is a simple kanban board for teams. See what needs doing,
            what is in progress and what is done.
          </p>
          <Link
            href="/auth/sign-up"
            className={cn(
              buttonVariants(),
              "h-11 bg-indigo-500 px-8 text-white hover:bg-indigo-400",
            )}
          >
            Get started
          </Link>
        </section>

        <section className="mx-auto w-full max-w-3xl">
          <BoardPreview />
        </section>

        {/* Features: one column on phones, three from the "sm" breakpoint */}
        <section className="grid gap-4 pb-12 sm:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="bg-white/5">
              <CardHeader>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.text}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </section>
      </div>
    </main>
  );
}
