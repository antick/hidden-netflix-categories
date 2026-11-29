import { History } from "lucide-react";
import type { FlatCategory, OpenCategoryFn } from "../lib/types";
import { CategoryRow } from "./CategoryRow";
import { EmptyState } from "./EmptyState";
import { SectionHeader } from "./SectionHeader";

interface RecentSectionProps {
  items: FlatCategory[];
  favorites: Set<string>;
  hidden: Set<string>;
  onOpen: OpenCategoryFn;
  onFavorite: (id: string) => void;
  onHide: (id: string) => void;
  onClear: () => void;
  showTitle?: boolean;
}

export function RecentSection({
  items,
  favorites,
  hidden,
  onOpen,
  onFavorite,
  onHide,
  onClear,
  showTitle = true,
}: RecentSectionProps) {
  return (
    <section className="px-2">
      <SectionHeader
        icon={History}
        title={showTitle ? "Recent" : undefined}
        action={items.length ? { label: "Clear", onClick: onClear } : undefined}
      />
      {items.length ? (
        items.map((category) => (
          <CategoryRow
            key={category.id}
            category={category}
            isFavorite={favorites.has(category.id)}
            isHidden={hidden.has(category.id)}
            onOpen={onOpen}
            onFavorite={onFavorite}
            onHide={onHide}
          />
        ))
      ) : (
        <EmptyState
          title="No recent categories"
          body="Categories you open with this extension appear here."
        />
      )}
    </section>
  );
}
