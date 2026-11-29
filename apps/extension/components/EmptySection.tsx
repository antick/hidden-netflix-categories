import { CircleOff } from "lucide-react";
import type { FlatCategory, OpenCategoryFn } from "../lib/types";
import { CategoryRow } from "./CategoryRow";
import { EmptyState } from "./EmptyState";
import { SectionHeader } from "./SectionHeader";

interface EmptySectionProps {
  items: FlatCategory[];
  favorites: Set<string>;
  hidden: Set<string>;
  onOpen: OpenCategoryFn;
  onFavorite: (id: string) => void;
  onHide: (id: string) => void;
  onUnmarkEmpty: (id: string) => void;
  onClearEmpty: () => void;
  showTitle?: boolean;
}

export function EmptySection({
  items,
  favorites,
  hidden,
  onOpen,
  onFavorite,
  onHide,
  onUnmarkEmpty,
  onClearEmpty,
  showTitle = true,
}: EmptySectionProps) {
  return (
    <section className="px-2 pb-4">
      <SectionHeader
        icon={CircleOff}
        title={showTitle ? `Empty (${items.length})` : undefined}
        action={
          items.length
            ? { label: "Restore all", onClick: onClearEmpty }
            : undefined
        }
      />
      {items.length ? (
        items.map((category) => (
          <div key={category.id}>
            <CategoryRow
              category={category}
              isFavorite={favorites.has(category.id)}
              isHidden={hidden.has(category.id)}
              onOpen={onOpen}
              onFavorite={onFavorite}
              onHide={onHide}
            />
            <div className="flex justify-end px-2 pb-1">
              <button
                type="button"
                onClick={() => onUnmarkEmpty(category.id)}
                className="text-[11px] text-[var(--color-muted)] hover:text-[var(--color-text)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:outline-none"
              >
                Restore to list
              </button>
            </div>
          </div>
        ))
      ) : (
        <EmptyState
          title="No empty categories yet"
          body="No saved empty categories. Automatic page detection is unavailable in the store release."
        />
      )}
    </section>
  );
}
