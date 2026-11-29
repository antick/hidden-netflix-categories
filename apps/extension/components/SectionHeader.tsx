import type { LucideIcon } from "lucide-react";

interface SectionHeaderProps {
  icon: LucideIcon;
  /** Omit to render only the action, aligned right. */
  title?: string;
  action?: { label: string; onClick: () => void };
  className?: string;
}

export function SectionHeader({
  icon: Icon,
  title,
  action,
  className = "px-2 pt-3 pb-1",
}: SectionHeaderProps) {
  if (!title && !action) return null;
  return (
    <div className={`flex items-center justify-between ${className}`}>
      {title ? (
        <h2 className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--color-muted)] uppercase">
          <Icon className="size-3.5" /> {title}
        </h2>
      ) : (
        <span />
      )}
      {action ? (
        <button
          type="button"
          onClick={action.onClick}
          className="rounded text-xs text-[var(--color-muted)] hover:text-[var(--color-text)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:outline-none"
        >
          {action.label}
        </button>
      ) : null}
    </div>
  );
}
