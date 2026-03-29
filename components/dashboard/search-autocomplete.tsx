"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { SearchResult } from "@/types/risk";

type SearchAutocompleteProps = {
  query: string;
  onQueryChange: (query: string) => void;
  onSearch: () => void;
  results: SearchResult[];
  onSelectResult: (id: string) => void;
};

export function SearchAutocomplete({
  query,
  onQueryChange,
  onSearch,
  results,
  onSelectResult,
}: SearchAutocompleteProps) {
  return (
    <div className="relative min-w-0 flex-1">
      <div className="flex gap-2">
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") onSearch();
          }}
          placeholder="지역명을 검색해 주세요"
          className="min-h-12 w-full rounded-full bg-brand-50 px-4 text-sm text-brand-900 placeholder:text-ink/70"
          aria-label="지역명 검색"
        />
        <button
          type="button"
          onClick={onSearch}
          className="pressable min-h-12 shrink-0 rounded-full bg-brand-900 px-5 text-sm font-semibold text-white hover:bg-brand-800"
        >
          검색
        </button>
      </div>

      <AnimatePresence>
        {query.trim() && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute left-0 right-0 top-14 z-20 card-surface p-2"
          >
            {results.length > 0 ? (
              <div className="space-y-1">
                {results.map((result) => (
                  <button
                    key={result.id}
                    type="button"
                    onClick={() => onSelectResult(result.id)}
                    className="pressable flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left hover:bg-brand-50"
                  >
                    <div>
                      <p className="text-sm font-semibold text-brand-900">
                        {result.province} {result.city}
                      </p>
                      <p className="text-xs text-ink">위험도 {result.riskLevel}</p>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl px-3 py-4 text-sm text-ink">
                검색 결과가 없습니다
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
