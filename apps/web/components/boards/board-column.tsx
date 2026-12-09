
import { useDroppable } from "@dnd-kit/react";
import type { getBoardSections } from "@repo/db";

type Section = Awaited<ReturnType<typeof getBoardSections>>[number];

export function BoardColumn({
  section,
  count,
  children,
  footer,
}: {
  section: Section;
  count: number;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  const { isDropTarget, ref } = useDroppable({
    id: section.id,
    type: "column",
    accept: "item"
  })

  return (
    <section
      ref={ref}

      className={`flex flex-col gap-3 rounded-xl p-3 transition-colors ${
        isDropTarget ? "bg-primary/10" : "bg-muted/50"
      }`}
    >
      <div className="flex items-center justify-between px-1">
        <h2 className="truncate text-sm font-medium">{section.title}</h2>
        <span className="text-xs text-muted-foreground">{count}</span>
      </div>

      <ul className="flex min-h-12 flex-col gap-2">{children}</ul>

      {footer}
    </section>
  );
}
