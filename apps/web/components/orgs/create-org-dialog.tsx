"use client";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useActionState, useState } from "react";
import { submitOrg } from "@/app/orgs/(list)/actions";

function CreateOrgForm({ onSuccess }: { onSuccess: () => void }) {
  const [name, setName] = useState("");

  async function handleSubmitOrg(
    prevState: Parameters<typeof submitOrg>[0],
    formData: FormData,
  ) {
    const state = await submitOrg(prevState, formData);
    if (state && "success" in state) {
      onSuccess();
    }
    return state;
  }

  const [state, formAction, isPending] = useActionState(handleSubmitOrg, null);

  return (
    <form className="flex flex-col gap-4" action={formAction}>
      <div className="flex flex-col gap-2">
        <Label htmlFor="org-name">Name</Label>
        <Input
          id="org-name"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          maxLength={100}
          placeholder="Acme Inc."
        />
      </div>
      {state && "error" in state && (
        <p role="alert" className="text-sm text-destructive">
          {state.error}
        </p>
      )}
      <Button type="submit" disabled={isPending}>
        {isPending ? "Creating org..." : "Create"}
      </Button>
    </form>
  );
}

export function CreateOrgDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className={buttonVariants()}>
        New organisation
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create organisation</DialogTitle>
          <DialogDescription>
            You can add boards once it exists.
          </DialogDescription>
        </DialogHeader>
        <CreateOrgForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
