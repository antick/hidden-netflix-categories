import { EyeOff } from "lucide-react";
import type { FlatCategory, OpenCategoryFn } from "../lib/types";
import { CategoryRow } from "./CategoryRow";
import { EmptyState } from "./EmptyState";
import { SectionHeader } from "./SectionHeader";

interface HiddenSectionProps {
  items: FlatCategory[];
  favorites: Set<string>;
  hidden: Set<string>;
  onOpen: OpenCategoryFn;
  onFavorite: (id: string) => void;
  onHide: (id: string) => void;
  onUnhide: (id: string) => void;
  onRestoreAll: () => void;
  showTitle?: boolean;
}

export function HiddenSection({
  items,
  favorites,
  hidden,
  onOpen,
  onFavorite,
  onHide,
  onUnhide,
  onRestoreAll,
  showTitle = true,
}: HiddenSectionProps) {
  return (
    <section className="px-2 pb-4">
      <SectionHeader
        icon={EyeOff}
        title={showTitle ? `Hidden (${items.length})` : undefined}
        action={
          items.length
            ? { label: "Restore all", onClick: onRestoreAll }
            : undefined
        }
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
            onUnhide={onUnhide}
          />
        ))
      ) : (
        <EmptyState
          title="Nothing hidden"
          body="Hide categories you do not want in the main list."
        />
      )}
    </section>
  );
}
