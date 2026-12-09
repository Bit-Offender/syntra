"use client";

import type { getBoardSections } from "@repo/db";
import { useRef, useState } from "react";
import { DragDropProvider } from "@dnd-kit/react";
import { move } from "@dnd-kit/helpers";
import { BoardColumn } from "./board-column";
import { SortableIssueCard } from "./sortable-issue-card";
import { CreateIssueForm } from "./create-issue-form";
import { moveIssueAction } from "@/app/orgs/[orgId]/boards/[boardId]/actions";

type BoardClientProps = {
  sections: Awaited<ReturnType<typeof getBoardSections>>;
  orgId: string;
  boardId: string;
  canEdit: boolean;
};

type Section = BoardClientProps["sections"][number];
type Issue = Section["issues"][number];
type BoardItems = Record<string, string[]>;

function toBoardItems(sections: BoardClientProps["sections"]): BoardItems {
  return Object.fromEntries(
    sections.map((section) => [
      section.id,
      section.issues.map((issue) => issue.id),
    ]),
  );
}

export default function BoardClient({
  sections,
  orgId,
  boardId,
  canEdit,
}: BoardClientProps) {
  const [items, setItems] = useState(() => toBoardItems(sections));
  const [prevSections, setPrevSections] = useState(sections);
  const snapshot = useRef<BoardItems | null>(null);
  const live = useRef<BoardItems>(items);

  if (sections !== prevSections) {
    setPrevSections(sections);
    const nextItems = toBoardItems(sections);
    setItems(nextItems);
    live.current = nextItems;
  }

  const issueById = new Map(
    sections.flatMap((s) => s.issues).map((issue) => [issue.id, issue]),
  );

  if (sections.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No sections yet. Create one to get started.
      </p>
    );
  }

  return (
    <DragDropProvider
      onDragStart={(event) => {
        snapshot.current = structuredClone(items);
        live.current = structuredClone(items);
      }}
      onDragOver={(event) => {
        const next = move(live.current, event);
        live.current = next;
        setItems(next);
      }}
      onDragEnd={async (event) => {
        if (event.canceled) {
          if (snapshot.current) {
            setItems(snapshot.current);
            live.current = snapshot.current;
          }
          snapshot.current = null;
          return;
        }
        const source = event.operation.source;
        
        if (!source) {snapshot.current = null; return;}
        

        const issueId = String(source.id);
        const board = live.current;
        const toSectionId = Object.keys(board).find((sectionId) =>
          board[sectionId]?.includes(issueId),
        );

        if (!toSectionId) {snapshot.current = null; return;}

        const list = board[toSectionId];
        if (!list) {snapshot.current = null; return;}
        const i = list.indexOf(issueId);

        if (i == -1) {snapshot.current = null; return;}

        const beforeId = list[i - 1] ?? null;
        const afterId = list[i + 1] ?? null;
        
        try {
          const res = await moveIssueAction(
          orgId,
          boardId,
          issueId,
          toSectionId,
          beforeId,
          afterId,
        );
        if ("error" in res) {
          if (snapshot.current) {
            setItems(snapshot.current);
            live.current = snapshot.current;
          }
        }
        } catch (error) {
          if (snapshot.current) {
            setItems(snapshot.current);
            live.current = snapshot.current;
          }
        } finally{
          snapshot.current = null;
        }
      }}
    >
      <div className="grid flex-1 auto-cols-[18rem] grid-flow-col items-start gap-4 overflow-x-auto pb-4">
        {sections.map((section) => {
          const issueIds = items[section.id] ?? [];

          return (
            <BoardColumn
              key={section.id}
              section={section}
              count={issueIds.length}
              footer={
                canEdit ? (
                  <CreateIssueForm
                    orgId={orgId}
                    boardId={boardId}
                    sectionId={section.id}
                  />
                ) : null
              }
            >
              {issueIds.map((issueId, index) => {
                const issue = issueById.get(issueId);
                if (!issue) return null;

                return (
                  <SortableIssueCard
                    key={issue.id}
                    issue={issue}
                    index={index}
                    sectionId={section.id}
                    orgId={orgId}
                    boardId={boardId}
                    canEdit={canEdit}
                  />
                );
              })}
            </BoardColumn>
          );
        })}
      </div>
    </DragDropProvider>
  );
}
