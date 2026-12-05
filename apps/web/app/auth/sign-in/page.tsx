"use client";

import Link from "next/link";
import { useActionState } from "react";

import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { signInWithEmail } from "./actions";
import { SocialButtons } from "@/components/auth/social-buttons";

export default function SignInForm() {
  const [state, formAction, isPending] = useActionState(signInWithEmail, null);

  return (
    <AuthShell>
      <Card className="bg-white/5 shadow-2xl backdrop-blur-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-semibold tracking-tight">
            <h1>Welcome back</h1>
          </CardTitle>
          <CardDescription>Sign in to your account.</CardDescription>
        </CardHeader>

        <CardContent>
          <form action={formAction} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="john@my-company.com"
                className="h-10"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="••••••••"
                className="h-10"
              />
            </div>

            {state?.error && (
              <p
                role="alert"
                className="rounded-md bg-red-500/10 px-3 py-2 text-sm text-red-300"
              >
                {state.error}
              </p>
            )}

            <Button
              type="submit"
              disabled={isPending}
              className="h-10 w-full bg-indigo-500 text-white hover:bg-indigo-400"
            >
              {isPending ? "Signing in..." : "Sign in"}
            </Button>
          </form>
        </CardContent>

        <SocialButtons />

        <CardFooter className="justify-center text-sm text-muted-foreground">
          <p>
            New here?{" "}
            <Link
              href="/auth/sign-up"
              className="text-indigo-300 hover:underline"
            >
              Create an account
            </Link>
          </p>
        </CardFooter>
      </Card>
    </AuthShell>
  );
}
