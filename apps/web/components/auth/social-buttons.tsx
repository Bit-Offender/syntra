"use client";

import { useActionState } from "react";

import { signInWithSocial } from "@/app/auth/social-actions";
import { Button } from "@/components/ui/button";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";

export function SocialButtons() {
  const [state, formAction, isPending] = useActionState(signInWithSocial, null);

  return (
    <div className="mt-5 flex flex-col gap-3">
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-white/10" />
        or continue with
        <span className="h-px flex-1 bg-white/10" />
      </div>

      <form action={formAction} className="grid grid-cols-2 gap-3">
        <Button
          type="submit"
          name="provider"
          value="google"
          variant="outline"
          disabled={isPending}
          className="h-10"
        >
          <FcGoogle className="size-5" />
          Google
        </Button>
        <Button
          type="submit"
          name="provider"
          value="github"
          variant="outline"
          disabled={isPending}
          className="h-10"
        >
          <FaGithub className="size-5" />
          GitHub
        </Button>
      </form>

      {state?.error && (
        <p role="alert" className="text-center text-sm text-red-300">
          {state.error}
        </p>
      )}
    </div>
  );
}
