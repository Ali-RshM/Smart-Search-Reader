export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center select-none">
      <div className="w-20 h-20 rounded-2xl bg-slate-800/60 border border-slate-700/50 flex items-center justify-center mb-5">
        <svg
          className="w-9 h-9 text-slate-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
      <h3 className="text-slate-400 font-medium text-sm mb-1">
        Start Searching
      </h3>
      <p className="text-slate-600 text-xs max-w-xs">
        Type a keyword above to search and highlight matches in the text. Use
        the arrow buttons to navigate between results.
      </p>
    </div>
  );
}
