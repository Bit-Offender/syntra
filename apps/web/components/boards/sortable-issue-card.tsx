
import { useSortable } from "@dnd-kit/react/sortable";
import type { getBoardSections } from "@repo/db";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import Link from "next/link";
import { DeleteIssueButton } from "./delete-issue-button";

type Section = Awaited<ReturnType<typeof getBoardSections>>[number];
type Issue = Section["issues"][number];

export function SortableIssueCard({
  issue,
  index,
  sectionId,
  orgId,
  boardId,
  canEdit,
}: {
  issue: Issue;
  index: number;
  sectionId: string;
  orgId: string;
  boardId: string;
  canEdit: boolean;
}) {
  const { isDragging, ref } = useSortable({
    id: issue.id,
    index: index,
    type: "item",
    accept: "item",
    group: sectionId,
    disabled: !canEdit
  })

  return (
    <li
      ref={ref}

      className={
        canEdit
          ? `cursor-grab active:cursor-grabbing ${
              isDragging ? "opacity-60" : ""
            }`
          : ""
      }
    >
      <Card className="gap-1 py-3">
        <CardHeader className="px-3">
          <div className="flex items-start justify-between gap-2">
            <Link href={`?issue=${issue.id}`} scroll={false} draggable={false}>
              <CardTitle className="text-sm">{issue.title}</CardTitle>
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
  );
}
