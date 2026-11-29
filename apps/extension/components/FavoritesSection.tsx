import { Star } from "lucide-react";
import type { FlatCategory, OpenCategoryFn } from "../lib/types";
import { CategoryRow } from "./CategoryRow";
import { EmptyState } from "./EmptyState";
import { SectionHeader } from "./SectionHeader";

interface FavoritesSectionProps {
  items: FlatCategory[];
  favorites: Set<string>;
  hidden: Set<string>;
  onOpen: OpenCategoryFn;
  onFavorite: (id: string) => void;
  onHide: (id: string) => void;
  showTitle?: boolean;
}

export function FavoritesSection({
  items,
  favorites,
  hidden,
  onOpen,
  onFavorite,
  onHide,
  showTitle = true,
}: FavoritesSectionProps) {
  return (
    <section className="px-2">
      <SectionHeader icon={Star} title={showTitle ? "Favorites" : undefined} />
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
          title="No favorites yet"
          body="Star a category to pin it here."
        />
      )}
    </section>
  );
}
