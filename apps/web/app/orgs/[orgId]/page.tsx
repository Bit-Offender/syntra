import Link from "next/link";

import { CreateBoardDialog } from "@/components/boards/create-board-dialog";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { getOrgRole, getUserBoards } from "@repo/db";
import { requireUser } from "@/lib/session";
import { InviteOrgForm } from "@/components/orgs/invite-org-form";

export const dynamic = "force-dynamic";

export default async function OrgPage({
  params,
}: {
  params: Promise<{ orgId: string }>;
}) {
  const { orgId } = await params;

  const user = await requireUser();

  const boards: { id: string; title: string }[] = await getUserBoards(
    user.id,
    orgId,
  );

  const role = await getOrgRole(user.id, orgId);

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Boards</h1>
          <p className="text-sm text-muted-foreground">
            Pick a board to open it.
          </p>
        </div>
        {role === "admin" && <InviteOrgForm orgId={orgId} />}
        {role === "admin" && <CreateBoardDialog orgId={orgId} />}
      </div>

      {boards.length === 0 ? (
        <p className="rounded-xl border border-dashed p-10 text-center text-sm text-muted-foreground">
          No boards yet.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {boards.map((board) => (
            <Link key={board.id} href={`/orgs/${orgId}/boards/${board.id}`}>
              <Card className="transition-colors hover:bg-accent">
                <CardHeader>
                  <CardTitle>{board.title}</CardTitle>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
