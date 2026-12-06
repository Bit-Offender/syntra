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
      </header>

      {sections.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No sections yet. Create one to get started.
        </p>
      ) : (
        <div className="grid flex-1 auto-cols-[18rem] grid-flow-col items-start gap-4 overflow-x-auto pb-4">
          {sections.map((section) => (
            <section
              key={section.id}
              className="flex flex-col gap-3 rounded-xl bg-muted/50 p-3"
            >
              <div className="flex items-center justify-between px-1">
                <h2 className="truncate text-sm font-medium">
                  {section.title}
                </h2>
                <span className="text-xs text-muted-foreground">
                  {section.issues.length}
                </span>
              </div>

              <ul className="flex min-h-12 flex-col gap-2">
                {section.issues.map((issue) => (
                  <li key={issue.id}>
                    <Card className="gap-1 py-3">
                      <CardHeader className="px-3">
                        <div className="flex items-start justify-between gap-2">
                          <Link href={`?issue=${issue.id}`} scroll={false}>
                            <CardTitle className="text-sm">
                              {issue.title}
                            </CardTitle>
                          </Link>
                          {canEdit && (
                            <DeleteIssueButton
                              orgId={orgId}
                              boardId={boardId}
                              issueId={issue.id}
                              issueTitle={issue.title}
                            />
                          )}
                        </div>
                      </CardHeader>
                      {issue.description && (
                        <CardContent className="px-3">
                          <p className="line-clamp-2 text-xs text-muted-foreground">
                            {issue.description}
                          </p>
                        </CardContent>
                      )}
                    </Card>
                  </li>
                ))}
              </ul>

              {canEdit && (
                <CreateIssueForm
                  orgId={orgId}
                  boardId={boardId}
                  sectionId={section.id}
                />
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
