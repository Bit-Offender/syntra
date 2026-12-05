"use client";

import { useActionState, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Button, buttonVariants } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { submitBoard } from "@/app/orgs/[orgId]/actions";

function CreateBoardForm({
  onSuccess,
  orgId,
}: {
  onSuccess: () => void;
  orgId: string;
}) {
  const [name, setName] = useState("");

  async function handleSubmitBoard(
    prevState: Parameters<typeof submitBoard>[0],
    formData: FormData,
  ) {
    const state = await submitBoard(prevState, formData, orgId);
    if (state && "success" in state) {
      onSuccess();
    }
    return state;
  }

  const [state, formAction, isPending] = useActionState(handleSubmitBoard, null);

  return (
    <form className="flex flex-col gap-4" action={formAction}>
      <div className="flex flex-col gap-2">
        <Label htmlFor="board-name">Name</Label>
        <Input
          id="board-name"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          maxLength={100}
          placeholder="Sprint 1"
        />
      </div>

      {state && "error" in state && (
        <p role="alert" className="text-sm text-destructive">
          {state.error}
        </p>
      )}

      <Button type="submit" disabled={isPending}>
        {isPending ? "Creating board..." : "Create"}
      </Button>
    </form>
  );
}

export function CreateBoardDialog({ orgId }: { orgId: string }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className={buttonVariants()}>New board</DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create board</DialogTitle>
          <DialogDescription>
            You can add boards once it exists.
          </DialogDescription>
        </DialogHeader>
        <CreateBoardForm onSuccess={() => setOpen(false)} orgId={orgId} />
      </DialogContent>
    </Dialog>
  );
}
