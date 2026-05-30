export interface MatchInfo {
  index: number; // which match (0-based)
  text: string; // the matched substring
}

export interface SearchResult {
  totalMatches: number;
  activeIndex: number;
}
