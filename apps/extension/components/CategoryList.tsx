import type { Category, FlatCategory, OpenCategoryFn } from "../lib/types";
import { CategoryGroup } from "./CategoryGroup";

interface CategoryListProps {
  tree: Category[];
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

export function CategoryList({ tree, ...props }: CategoryListProps) {
  return (
    <div className="flex flex-col gap-0.5 pb-3">
      {tree.map((category) => (
        <CategoryGroup key={category.id} category={category} {...props} />
      ))}
    </div>
  );
}
