"use client";

import { useActionState, useEffect, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { inviteMemberAction } from "@/app/orgs/[orgId]/boards/[boardId]/actions";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
      <Select name="role" defaultValue="viewer">
        <SelectTrigger className="h-9 w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="viewer">Viewer</SelectItem>
          <SelectItem value="editor">Editor</SelectItem>
        </SelectContent>
      </Select>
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
