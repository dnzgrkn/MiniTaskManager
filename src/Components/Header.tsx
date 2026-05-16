interface HeaderProps {
  totalCount: number;
  doneCount: number;
}

export default function Header({ totalCount, doneCount }: HeaderProps) {
  const progress = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return (
    <header className="border-b border-cream-200 bg-cream-50 sticky top-0 z-10 backdrop-blur-sm/30">
      <div className="max-w-3xl mx-auto px-6 py-6 flex items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-ink-500 font-medium">
            Mini · Görev Yöneticisi
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-forest-900 leading-none mt-1">
            <span className="italic">Bugün</span> ne yapacaksın?
          </h1>
        </div>
        <div className="text-right shrink-0">
          <div className="text-3xl font-display text-forest-700 leading-none">
            {doneCount}<span className="text-ink-300">/{totalCount}</span>
          </div>
          <div className="text-xs text-ink-500 mt-1">tamamlandı · %{progress}</div>
        </div>
      </div>
    </header>
  );
}
