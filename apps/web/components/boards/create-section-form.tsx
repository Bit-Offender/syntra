"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createSection } from "@/app/orgs/[orgId]/boards/[boardId]/actions";

export function CreateSectionForm({
  orgId,
  boardId,
}: {
  orgId: string;
  boardId: string;
}) {
  const [title, setTitle] = useState("");

  async function handleSubmitSection(
    prevState: Parameters<typeof createSection>[0],
    formData: FormData,
  ) {
    const result = await createSection(prevState, formData, orgId, boardId);
    if ("success" in result) setTitle("");
    return result;
  }

  const [state, formAction, isPending] = useActionState(
    handleSubmitSection,
    null,
  );

  return (
    <form action={formAction} className="flex items-center gap-2">
      <Input
        name="title"
        placeholder="Section title"
        aria-label="Section title"
        required
        className="w-48"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        maxLength={100}
      />
      <Button type="submit" disabled={isPending}>
        {isPending ? "Creating..." : "New section"}
      </Button>
      {state && "error" in state && (
        <p role="alert" className="text-sm text-destructive">
          {state.error}
        </p>
      )}
    </form>
  );
}
