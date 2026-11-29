import { History, ListTree } from "lucide-react";
import { RECENT_SHORTCUT_LIMIT } from "../lib/preferences";
import type { FlatCategory, OpenCategoryFn } from "../lib/types";
import { CategoryRow } from "./CategoryRow";
import { SectionHeader } from "./SectionHeader";

interface RecentShortcutsProps {
  /** Recent categories, newest first. Only the first few are shown. */
  items: FlatCategory[];
  favorites: Set<string>;
  hidden: Set<string>;
  onOpen: OpenCategoryFn;
  onFavorite: (id: string) => void;
  onHide: (id: string) => void;
  onSeeAll: () => void;
}

/**
 * Pins the last few opened categories above the full list, so a category
 * opened from deep inside a collapsed group is one click away next time.
 */
export function RecentShortcuts({
  items,
  favorites,
  hidden,
  onOpen,
  onFavorite,
  onHide,
  onSeeAll,
}: RecentShortcutsProps) {
  if (!items.length) return null;
  const shown = items.slice(0, RECENT_SHORTCUT_LIMIT);
  const more = items.length - shown.length;

  return (
    <>
      <section
        aria-label="Recently opened"
        className="mx-3 mt-1 rounded-xl border border-[var(--color-line)] bg-[var(--color-ink-soft)] px-1 pb-1"
      >
        <SectionHeader
          icon={History}
          title="Recently opened"
          className="px-2 pt-2 pb-0.5"
          action={
            more > 0
              ? { label: `See all ${items.length}`, onClick: onSeeAll }
              : undefined
          }
        />
        {shown.map((category) => (
          <CategoryRow
            key={category.id}
            category={category}
            isFavorite={favorites.has(category.id)}
            isHidden={hidden.has(category.id)}
            onOpen={onOpen}
            onFavorite={onFavorite}
            onHide={onHide}
          />
        ))}
      </section>
      <SectionHeader
        icon={ListTree}
        title="All categories"
        className="px-4 pt-3 pb-1"
      />
    </>
  );
}
