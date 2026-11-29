import type { Category, FlatCategory, OpenCategoryFn } from "../lib/types";
import { CategoryRow } from "./CategoryRow";

interface CategoryGroupProps {
  category: Category;
  flatById: Map<string, FlatCategory>;
  favorites: Set<string>;
  hidden: Set<string>;
  expandedIds: Set<string>;
  lastOpenedId?: string;
  onToggleExpand: (id: string) => void;
  onOpen: OpenCategoryFn;
  onFavorite: (id: string) => void;
  onHide: (id: string) => void;
}

export function CategoryGroup(props: CategoryGroupProps) {
  const {
    category,
    flatById,
    favorites,
    hidden,
    expandedIds,
    lastOpenedId,
    onToggleExpand,
    onOpen,
    onFavorite,
    onHide,
  } = props;
  const flat = flatById.get(category.id);
  const children = category.children ?? [];
  const open = expandedIds.has(category.id);

  if (!flat) return null;

  return (
    <section className="px-2">
      <CategoryRow
        category={flat}
        isFavorite={favorites.has(category.id)}
        isHidden={hidden.has(category.id)}
        lastOpened={lastOpenedId === category.id}
        expandable={children.length > 0}
        expanded={open}
        onToggleExpand={() => onToggleExpand(category.id)}
        onOpen={onOpen}
        onFavorite={onFavorite}
        onHide={onHide}
      />
      {open && children.length ? (
        <div className="ml-4 border-l border-[var(--color-line)] pl-1">
          {children.map((child) => {
            if (child.children?.length) {
              return (
                <CategoryGroup key={child.id} {...props} category={child} />
              );
            }
            const flatChild = flatById.get(child.id);
            if (!flatChild) return null;
            return (
              <CategoryRow
                key={child.id}
                category={flatChild}
                isFavorite={favorites.has(child.id)}
                isHidden={hidden.has(child.id)}
                lastOpened={lastOpenedId === child.id}
                onOpen={onOpen}
                onFavorite={onFavorite}
                onHide={onHide}
              />
            );
          })}
        </div>
      ) : null}
    </section>
  );
}
