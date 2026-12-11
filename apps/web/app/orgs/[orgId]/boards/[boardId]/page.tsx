import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreateSectionForm } from "@/components/boards/create-section-form";
import { DeleteIssueButton } from "@/components/boards/delete-issue-button";
import { CreateIssueForm } from "@/components/boards/create-issue-form";
import {
  getBoard,
  getBoardRole,
  getBoardSections,
  getIssueComments,
  getOrgRole,
} from "@repo/db";
import { requireUser } from "@/lib/session";
import Link from "next/link";
import BoardClient from "@/components/boards/board-client";
import { IssuePanel } from "@/components/boards/issue-panel";
import { InviteForm } from "@/components/boards/invite-form";

export default async function BoardPage({
  params,
  searchParams,
}: {
  params: Promise<{ orgId: string; boardId: string }>;
  searchParams: Promise<{ issue?: string }>;
}) {
  const { orgId, boardId } = await params;
  const { issue: issueId } = await searchParams;
  
  const user = await requireUser();

  const board = await getBoard(boardId);
  if (!board || board.orgId !== orgId) notFound();

  const orgRole = await getOrgRole(user.id, orgId);
  if (!orgRole) notFound();

  const isAdmin = orgRole === "admin";
  const boardRole = isAdmin ? null : await getBoardRole(user.id, boardId);
  if (!isAdmin && !boardRole) notFound();
  
  const canEdit = isAdmin || boardRole === "editor";

  const sections = await getBoardSections(boardId);

  const openIssue = issueId
    ? sections.flatMap((s) => s.issues).find((i) => i.id === issueId)
    : undefined;
  const comments = openIssue ? await getIssueComments(openIssue.id) : [];

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-6 p-6">
      <header className="flex items-center justify-between gap-4">
        <h1 className="truncate text-2xl font-semibold">{board.title}</h1>
        {canEdit && <CreateSectionForm orgId={orgId} boardId={boardId} />}
        {orgRole === "admin" && <InviteForm orgId={orgId} boardId={boardId} />}
      </header>

      <BoardClient
        sections={sections}
        orgId={orgId}
        boardId={boardId}
        canEdit={canEdit}
      />

      {openIssue && (
        <IssuePanel
          key={openIssue.id}
          orgId={orgId}
          boardId={boardId}
          issue={openIssue}
          comments={comments}
        />
      )}
    </div>
  );
}
