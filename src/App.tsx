import EmptyState from "./components/EmptyState";
import Header from "./components/Header";
import HighlightedText from "./components/HighlightedText";
import SearchBar from "./components/SearchBar";
import { useSearch } from "./hooks/useSearch";

export default function App() {
  const {
    query,
    activeIndex,
    totalMatches,
    filteredSuggestions,
    handleSearch,
    goToNext,
    goToPrev,
    text,
  } = useSearch();

  const hasResults = totalMatches > 0;
  const hasQuery = query.trim().length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/*  Header  */}
        <Header />

        {/*  Search Bar  */}
        <SearchBar
          query={query}
          suggestions={filteredSuggestions}
          totalMatches={totalMatches}
          activeIndex={activeIndex}
          onSearch={handleSearch}
          onNext={goToNext}
          onPrev={goToPrev}
        />

        {/*  Result Summary  */}
        {hasQuery && (
          <div className="mt-4 mb-6 flex items-center gap-2 text-xs">
            {hasResults ? (
              <>
                <span className="inline-flex items-center gap-1 bg-indigo-500/15 text-indigo-400 border border-indigo-500/20 rounded-full px-3 py-1">
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {totalMatches} match{totalMatches !== 1 ? "es" : ""} found
                </span>
                <span className="text-slate-500">
                  · Viewing match {activeIndex + 1}
                </span>
              </>
            ) : (
              <span className="inline-flex items-center gap-1 bg-red-500/15 text-red-400 border border-red-500/20 rounded-full px-3 py-1">
                <svg
                  className="w-3 h-3"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
                No matches found
              </span>
            )}
          </div>
        )}

        {/*  Text Content  */}
        <div className="bg-slate-800/40 mt-4 border border-slate-700/50 rounded-2xl p-6 sm:p-8 min-h-[300px] max-h-[65vh] overflow-y-auto custom-scrollbar shadow-xl shadow-slate-900/30">
          {hasQuery ? (
            <HighlightedText
              text={text}
              query={query}
              activeIndex={activeIndex}
              totalMatches={totalMatches}
            />
          ) : (
            <EmptyState />
          )}
        </div>

        {/*  Footer  */}
        <footer className="mt-8 text-center text-xs text-slate-600">
          <p>Smart Search Reader · PWA · Offline Ready</p>
        </footer>
      </div>
    </div>
  );
}
