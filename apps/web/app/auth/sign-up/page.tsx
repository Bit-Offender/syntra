"use client";

import Link from "next/link";
import { useActionState, useState, type FormEvent } from "react";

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

import { signUpWithEmail } from "./actions";
import { SocialButtons } from "@/components/auth/social-buttons";

export default function SignUpForm() {
  const [state, formAction, isPending] = useActionState(signUpWithEmail, null);
  const [mismatch, setMismatch] = useState(false);
  const error = mismatch ? "Passwords do not match" : state?.error;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    const data = new FormData(e.currentTarget);
    if (data.get("password") !== data.get("confirmPassword")) {
      e.preventDefault();
      setMismatch(true);
    }
  }

  return (
    <AuthShell>
      <Card className="bg-white/5 shadow-2xl backdrop-blur-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-semibold tracking-tight">
            <h1>Create your account</h1>
          </CardTitle>
          <CardDescription>It only takes a minute.</CardDescription>
        </CardHeader>

        <CardContent>
          <form
            action={formAction}
            onSubmit={handleSubmit}
            onChange={() => setMismatch(false)}
            className="flex flex-col gap-5"
          >
            <div className="flex flex-col gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="John Doe"
                className="h-10"
              />
            </div>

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
                autoComplete="new-password"
                minLength={8}
                required
                placeholder="••••••••"
                className="h-10"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="confirmPassword">Confirm password</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                placeholder="••••••••"
                className="h-10"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-md bg-red-500/10 px-3 py-2 text-sm text-red-300"
              >
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={isPending}
              className="h-10 w-full bg-indigo-500 text-white hover:bg-indigo-400"
            >
              {isPending ? "Creating account..." : "Create account"}
            </Button>
          </form>
        </CardContent>

        <SocialButtons />

        <CardFooter className="justify-center text-sm text-muted-foreground">
          <p>
            Already have an account?{" "}
            <Link
              href="/auth/sign-in"
              className="text-indigo-300 hover:underline"
            >
              Sign in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </AuthShell>
  );
}
