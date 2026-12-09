"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createCommentAction } from "@/app/orgs/[orgId]/boards/[boardId]/actions"

type Props = { orgId: string; boardId: string; issueId: string };

export function CreateCommentForm({ orgId, boardId, issueId }: Props) {
  const [state, formAction, isPending] = useActionState(
    createCommentAction.bind(null, orgId, boardId, issueId),
    null,
  );

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <Textarea name="content" placeholder="Write a comment..." aria-label="Comment" maxLength={2000} required />
      {state?.error && (
        <p role="alert" className="text-sm text-destructive">{state.error}</p>
      )}
      <Button type="submit" size="sm" disabled={isPending} className="self-end">
        {isPending ? "Posting..." : "Comment"}
      </Button>
    </form>
  );
}