import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreateSectionForm } from "@/components/boards/create-section-form";
import { getBoard, getBoardRole, getBoardSections, getOrgRole } from "@repo/db";
import { requireUser } from "@/lib/session";

type Issue = {
  id: string;
  title: string;
  description: string | null;
};

type Section = {
  id: string;
  title: string;
  issues: Issue[];
};

const board = { title: "Board title" };


export default async function BoardPage({
  params,
}: {
  params: Promise<{ orgId: string; boardId: string }>;
}) {
  const { orgId, boardId } = await params;
  const user = await requireUser();

  const board = await getBoard(boardId);
  if (!board || board.orgId !== orgId) notFound();

  const orgRole = await getOrgRole(user.id, orgId);
  if (!orgRole) notFound();

  const isAdmin = orgRole === "admin";
  const boardRole = isAdmin ? null : await getBoardRole(user.id, boardId);
  if (!isAdmin && !boardRole) notFound();

  const canEdit = isAdmin || boardRole === "editor";

  const rows = await getBoardSections(boardId);
  const sections: Section[] = rows.map((row) => ({ ...row, issues: [] }));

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
                        <CardTitle className="text-sm">{issue.title}</CardTitle>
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

              <Button variant="ghost" size="sm" className="justify-start">
                + Add issue
              </Button>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
