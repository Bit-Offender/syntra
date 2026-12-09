"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createIssueAction } from "@/app/orgs/[orgId]/boards/[boardId]/actions";
import { Textarea } from "../ui/textarea";

type State = { error: string } | { success: boolean } | null;

export function CreateIssueForm({
  orgId,
  boardId,
  sectionId,
}: {
  orgId: string;
  boardId: string;
  sectionId: string;
}) {
  const [open, setOpen] = useState(false);

  const [state, action, pending] = useActionState(
    async (prev: State, formData: FormData) => {
      const result = await createIssueAction(
        prev,
        formData,
        orgId,
        boardId,
        sectionId,
      );
      if ("success" in result) setOpen(false);
      return result;
    },
    null,
  );

  if (!open) {
    return (
      <Button
        variant="ghost"
        size="sm"
        className="justify-start"
        onClick={() => setOpen(true)}
      >
        + Add issue
      </Button>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-2">
      <Input name="title" placeholder="Issue title" required autoFocus />
      <Textarea
        name="description"
        placeholder="Description (optional)"
        rows={3}
        className="rounded-md border bg-background px-3 py-2 text-sm"
      />

      {state && "error" in state && (
        <p className="text-sm text-destructive">{state.error}</p>
      )}

      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={pending}>
          {pending ? "Adding..." : "Add"}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => setOpen(false)}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}