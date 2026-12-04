// A fake, static board. It is only decoration and reads no real data.
const columns = [
  { title: 'To do', dot: 'bg-sky-400', cards: ['Design the schema', 'Invite teammates'] },
  { title: 'In progress', dot: 'bg-amber-300', cards: ['Build the board'] },
  { title: 'Done', dot: 'bg-emerald-400', cards: ['Set up auth', 'Create the repo'] },
];

export function BoardPreview() {
  return (
    <div className="grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 text-left shadow-2xl backdrop-blur-xl">
      {/* One column for each item in the array above */}
      {columns.map((column) => (
        <div key={column.title} className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
            <span className={`size-2 rounded-full ${column.dot}`} />
            {column.title}
          </div>

          {column.cards.map((card) => (
            <div key={card} className="rounded-lg border border-white/10 bg-slate-900/80 p-3 text-xs text-slate-200">
              {card}
              <div className="mt-3 h-1.5 w-1/2 rounded-full bg-white/10" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}