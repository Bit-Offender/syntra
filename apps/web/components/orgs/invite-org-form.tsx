"use client";

import { useActionState, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { inviteOrgMemberAction } from "@/app/orgs/[orgId]/actions";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function InviteOrgForm({ orgId }: { orgId: string }) {
  const [message, formAction, isPending] = useActionState(
    inviteOrgMemberAction.bind(null, orgId),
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
    <form action={formAction} className="flex flex-wrap items-center gap-2">
      <Input
        name="email"
        type="email"
        placeholder="teammate@email.com"
        required
        className="w-60"
      />

      <Select name="role" defaultValue="member">
        <SelectTrigger className="h-9 w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="member">Member</SelectItem>
          <SelectItem value="admin">Admin</SelectItem>
        </SelectContent>
      </Select>
      <Button type="submit" disabled={isPending}>
        {isPending ? "Adding..." : "Invite"}
      </Button>
      {visible && message && (
        <p className="text-sm text-muted-foreground">{message}</p>
      )}
    </form>
  );
}
