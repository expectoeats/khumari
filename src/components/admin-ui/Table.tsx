import { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ─── DataTable — restrained, bordered, scannable ────────────── */

export type Column<T> = {
  key: string;
  header: ReactNode;
  cell: (row: T, i: number) => ReactNode;
  align?: "left" | "right" | "center";
  className?: string;
  width?: string;
};

type DataTableProps<T> = {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T, i: number) => string;
  onRowClick?: (row: T) => void;
  emptyState?: ReactNode;
  loading?: boolean;
  rowClassName?: (row: T, i: number) => string | undefined;
  className?: string;
};

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  onRowClick,
  emptyState,
  loading = false,
  rowClassName,
  className,
}: DataTableProps<T>) {
  const alignClass = (a?: "left" | "right" | "center") =>
    a === "right" ? "text-right" : a === "center" ? "text-center" : "text-left";

  return (
    <div className={cn("w-full overflow-auto", className)}>
      <table className="w-full border-collapse text-[13px]">
        <thead>
          <tr className="bg-[var(--admin-surface-2)] border-b border-[var(--admin-border-soft)]">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={cn(
                  "px-4 py-2.5 font-medium text-[11px] uppercase tracking-wider text-[var(--admin-text-muted)] whitespace-nowrap",
                  alignClass(col.align),
                  col.className
                )}
                style={col.width ? { width: col.width } : undefined}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <tr key={`skeleton-${i}`} className="border-b border-[var(--admin-border-soft)]">
                {columns.map((col, j) => (
                  <td
                    key={`skel-${col.key}-${j}`}
                    className="px-4 py-3"
                  >
                    <div className="h-3.5 rounded-[4px] bg-[var(--admin-surface-2)] animate-pulse w-3/4" />
                  </td>
                ))}
              </tr>
            ))
          ) : rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-16 text-center"
              >
                {emptyState ?? (
                  <p className="text-[13px] text-[var(--admin-text-secondary)]">
                    No records found.
                  </p>
                )}
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr
                key={rowKey(row, i)}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={cn(
                  "border-b border-[var(--admin-border-soft)]",
                  onRowClick ? "cursor-pointer" : "",
                  "hover:bg-[var(--admin-surface-2)]/50",
                  rowClassName?.(row, i)
                )}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cn(
                      "px-4 py-2.5 text-[var(--admin-text)] align-middle",
                      alignClass(col.align),
                      col.className
                    )}
                  >
                    {col.cell(row, i)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

/* ─── FilterTabs — segmented control for filters ─────────────── */
type FilterTabsProps<T extends string> = {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: ReactNode }[];
  className?: string;
};

export function FilterTabs<T extends string>({ value, onChange, options, className }: FilterTabsProps<T>) {
  return (
    <div
      role="tablist"
      className={cn(
        "inline-flex items-center p-0.5 gap-0.5 bg-[var(--admin-surface)] border border-[var(--admin-border)] rounded-[6px]",
        className
      )}
    >
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "px-3 h-7 text-[11px] font-medium rounded-[4px] whitespace-nowrap transition-colors",
              active
                ? "bg-[var(--admin-accent-soft)] text-[var(--admin-accent)] border border-[var(--admin-accent-border)]"
                : "text-[var(--admin-text-secondary)] hover:text-[var(--admin-text)] hover:bg-[var(--admin-surface-2)] border border-transparent"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/* ─── Toolbar — compact horizontal action bar ────────────────── */
export function AdminToolbar({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn(
      "flex flex-col sm:flex-row sm:items-center gap-3 justify-between",
      className
    )}>
      {children}
    </div>
  );
}
