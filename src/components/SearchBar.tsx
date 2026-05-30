import { useEffect, useRef, useState } from "react";

interface SearchBarProps {
  query: string;
  suggestions: string[];
  totalMatches: number;
  activeIndex: number;
  onSearch: (value: string) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function SearchBar({
  query,
  suggestions,
  totalMatches,
  activeIndex,
  onSearch,
  onNext,
  onPrev,
}: SearchBarProps) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Close suggestions on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Keyboard navigation
  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      setShowSuggestions(false);
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
      inputRef.current?.blur();
    }
  }

  function selectSuggestion(word: string) {
    onSearch(word);
    setShowSuggestions(false);
    inputRef.current?.focus();
  }

  return (
    <div ref={wrapperRef} className="relative w-full max-w-2xl mx-auto">
      {/* Search Input Row  */}
      <div className="flex items-center gap-2 bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-2xl px-4 py-3 shadow-lg shadow-slate-900/50 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/30 transition-all duration-300">
        <svg
          className="w-5 h-5 text-slate-400 shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>

        <input
          ref={inputRef}
          type="text"
          value={query}
          aria-label="Search text"
          aria-autocomplete="list"
          role="combobox"
          // onChange={(e) => {
          //   onSearch(e.target.value);
          //   setShowSuggestions(true);
          // }}
          onChange={(e) => {
            const value = e.target.value;

            onSearch(value);

            setShowSuggestions(value.trim().length > 0);
          }}
          onFocus={() => setShowSuggestions(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search for keywords..."
          className="flex-1 bg-transparent text-slate-100 placeholder:text-slate-500 outline-none text-sm"
        />

        {/*  Match Counter & Navigation  */}
        {totalMatches > 0 && (
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-slate-400 font-mono tabular-nums">
              {activeIndex + 1}/{totalMatches}
            </span>

            <button
              onClick={onPrev}
              className="p-1 rounded-lg hover:bg-slate-700 active:bg-slate-600 text-slate-400 hover:text-slate-200 transition-colors duration-150"
              aria-label="Previous match"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 15l7-7 7 7"
                />
              </svg>
            </button>

            <button
              onClick={onNext}
              className="p-1 rounded-lg hover:bg-slate-700 active:bg-slate-600 text-slate-400 hover:text-slate-200 transition-colors duration-150"
              aria-label="Next match"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>
        )}

        {/* Clear button */}
        {query && (
          <button
            onClick={() => onSearch("")}
            className="p-1 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors duration-150"
            aria-label="Clear search"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>

      {/*  Autocomplete Dropdown  */}
      {showSuggestions && suggestions.length > 0 && (
        <ul
          role="listbox"
          className="autocomplete-list absolute left-0 right-0 top-full mt-2 bg-slate-800 border border-slate-700 rounded-xl shadow-xl shadow-slate-900/50 overflow-hidden z-50"
        >
          {suggestions.map((word) => (
            <li role="option" key={word}>
              <button
                onClick={() => selectSuggestion(word)}
                className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-indigo-600/20 hover:text-indigo-300 transition-colors duration-150 flex items-center gap-2"
              >
                <svg
                  className="w-3.5 h-3.5 text-slate-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                {word}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
