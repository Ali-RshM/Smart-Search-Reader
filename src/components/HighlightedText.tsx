import { useCallback, useEffect, useMemo, useRef } from "react";

interface HighlightedTextProps {
  text: string;
  query: string;
  activeIndex: number;
  totalMatches: number;
}

export default function HighlightedText({
  text,
  query,
  activeIndex,
  totalMatches,
}: HighlightedTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // ── Build highlighted HTML
  const segments = useMemo(() => {
    if (!query.trim()) return [{ type: "text" as const, content: text }];

    const regex = new RegExp(`(${escapeRegex(query)})`, "gi");
    const parts = text.split(regex);

    let matchCounter = 0;
    return parts
      .filter((p) => p.length > 0)
      .map((part) => {
        const isMatch = part.toLowerCase() === query.toLowerCase();

        if (isMatch) {
          const currentIndex = matchCounter++;
          return {
            type: "highlight" as const,
            content: part,
            matchIndex: currentIndex,
          };
        }
        return { type: "text" as const, content: part };
      });
  }, [text, query]);

  // ── Scroll to active match
  const scrollToActive = useCallback(() => {
    if (!containerRef.current || totalMatches === 0) return;

    const activeEl = containerRef.current.querySelector(
      `[data-match-index="${activeIndex}"]`,
    );
    if (activeEl) {
      activeEl.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [activeIndex, totalMatches]);

  useEffect(() => {
    // Small delay to let DOM update first
    const id = requestAnimationFrame(scrollToActive);
    return () => cancelAnimationFrame(id);
  }, [scrollToActive]);

  return (
    <div
      ref={containerRef}
      className="custom-scrollbar prose prose-invert max-w-none leading-relaxed text-slate-300 text-base whitespace-pre-wrap"
    >
      {segments.map((seg, i) =>
        seg.type === "text" ? (
          <span key={i}>{seg.content}</span>
        ) : (
          <mark
            key={i}
            data-match-index={seg.matchIndex}
            className={
              seg.matchIndex === activeIndex
                ? "search-highlight-active"
                : "search-highlight"
            }
          >
            {seg.content}
          </mark>
        ),
      )}
    </div>
  );
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
