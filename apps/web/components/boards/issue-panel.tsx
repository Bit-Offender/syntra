"use client";

import type { getBoardSections, getIssueComments } from "@repo/db";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useRouter, usePathname } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { CreateCommentForm } from "./create-comment-form";

type Issue = Awaited<
  ReturnType<typeof getBoardSections>
>[number]["issues"][number];

type IssuePanelProps = {
  orgId: string;
  boardId: string;
  issue: Issue;
  comments: Awaited<ReturnType<typeof getIssueComments>>;
};

export function IssuePanel({
  orgId,
  boardId,
  issue,
  comments,
}: IssuePanelProps) {
  const pathname = usePathname();
  const router = useRouter();

  function handleOpenChange(open: boolean) {
    if (!open) {
      router.replace(pathname, { scroll: false });
    }
  }

  return (
    <Sheet open onOpenChange={handleOpenChange}>
      <SheetContent className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>{issue.title}</SheetTitle>
          <SheetDescription>
            {issue.description ?? "No description."}
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-2 px-4">
          <h3 className="text-sm font-medium">Comments</h3>
          {comments.length === 0 ? (
            <p className="text-sm text-muted-foreground">No comments yet.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {comments.map((comment) => (
                <li
                  key={comment.id}
                  className="flex gap-3 rounded-lg bg-muted p-3 text-sm"
                >
                  <Avatar className="size-8">
                    <AvatarImage
                      src={comment.authorImage ?? undefined}
                      alt=""
                    />
                    <AvatarFallback>
                      {comment.authorName.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="font-medium">{comment.authorName}</p>
                    <p className="whitespace-pre-wrap break-words">
                      {comment.content}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <CreateCommentForm
            orgId={orgId}
            boardId={boardId}
            issueId={issue.id}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
