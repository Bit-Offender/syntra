"use client";

import { useActionState, useEffect, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { inviteMemberAction } from "@/app/orgs/[orgId]/boards/[boardId]/actions";
import { cn } from "@/lib/utils";

export function InviteForm({
  orgId,
  boardId,
}: {
  orgId: string;
  boardId: string;
}) {
  const [message, formAction, isPending] = useActionState(
    inviteMemberAction.bind(null, orgId, boardId),
    "",
  );

    const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isPending) {
      setVisible(false); 
      return;
    }
    if (!message) return;

    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 3000);
    return () => clearTimeout(timer); 
  }, [isPending, message]);

  return (
    <form
      action={formAction}
      onSubmit={() => console.log("form submitted")}
      className="flex flex-wrap items-center gap-2"
    >
      <Input
        name="email"
        type="email"
        placeholder="teammate@email.com"
        required
        className="w-60"
      />
      <select
        name="role"
        className="h-9 rounded-md border bg-background px-2 text-sm"
      >
        <option value="viewer">Viewer</option>
        <option value="editor">Editor</option>
      </select>
      <Button
        type="button"
        disabled={isPending}
        onClick={(e) => e.currentTarget.form?.requestSubmit()}
      >
        {isPending ? "Adding..." : "Invite"}
      </Button>
      {visible && message && (
        <p className="text-sm text-muted-foreground">{message}</p>
      )}
    </form>
  );
}
