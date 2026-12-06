"use client";

import { useActionState, useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { deleteIssueAction } from "@/app/orgs/[orgId]/boards/[boardId]/actions";

export function DeleteIssueButton({
  orgId,
  boardId,
  issueId,
  issueTitle,
}: {
  orgId: string;
  boardId: string;
  issueId: string;
  issueTitle: string;
}) {
  const [open, setOpen] = useState(false);

  async function handleDeleteIssue(
    prevState: Parameters<typeof deleteIssueAction>[0],
  ) {
    return await deleteIssueAction(prevState, orgId, boardId, issueId);
  }

  const [state, formAction, isPending] = useActionState(
    handleDeleteIssue,
    null,
  );

  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        if (isPending) return;
        setOpen(next);
      }}
    >
      <AlertDialogTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="size-7 shrink-0 text-muted-foreground hover:text-destructive"
            aria-label={`Delete ${issueTitle}`}
          />
        }
      >
        <Trash2 className="size-4" />
      </AlertDialogTrigger>

      <AlertDialogContent>
        <form action={formAction} className="grid gap-4">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this issue?</AlertDialogTitle>
            <AlertDialogDescription>
              &quot;{issueTitle}&quot; and all of its comments will be
              permanently deleted. This can&apos;t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          {state && "error" in state && (
            <p role="alert" className="text-sm text-destructive">
              {state.error}
            </p>
          )}

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
            <Button type="submit" variant="destructive" disabled={isPending}>
              {isPending ? "Deleting..." : "Delete"}
            </Button>
          </AlertDialogFooter>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  );
}