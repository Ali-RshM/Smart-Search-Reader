import { useCallback, useMemo, useState } from "react";
import { buildSuggestions, sampleText } from "../data/sampleText";
import type { SearchResult } from "../types";

export function useSearch() {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  // ── Autocomplete suggestions ──────────────────
  const suggestions = useMemo(() => buildSuggestions(sampleText), []);

  const filteredSuggestions = useMemo(() => {
    if (!query.trim()) return [];
    const lower = query.toLowerCase();
    return suggestions.filter((s) => s.startsWith(lower)).slice(0, 8);
  }, [query, suggestions]);

  // ── Search logic ──────────────────────────────
  const searchResult = useMemo((): SearchResult => {
    if (!query.trim()) {
      return { totalMatches: 0, activeIndex: 0 };
    }

    const regex = new RegExp(escapeRegex(query), "gi");
    const matches = sampleText.match(regex);
    const total = matches ? matches.length : 0;

    return {
      totalMatches: total,
      activeIndex: total > 0 ? Math.min(activeIndex, total - 1) : 0,
    };
  }, [query, activeIndex]);

  const totalMatches = searchResult.totalMatches;

  // ── Navigation ────────────────────────────────
  const goToNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (totalMatches === 0) return 0;
      return (prev + 1) % totalMatches;
    });
  }, [totalMatches]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (totalMatches === 0) return 0;
      return (prev - 1 + totalMatches) % totalMatches;
    });
  }, [totalMatches]);

  const handleSearch = useCallback((value: string) => {
    setQuery(value);
    setActiveIndex(0);
  }, []);

  return {
    query,
    searchResult,
    activeIndex,
    totalMatches,
    filteredSuggestions,
    handleSearch,
    goToNext,
    goToPrev,
    text: sampleText,
  };
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
