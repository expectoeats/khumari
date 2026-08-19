import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import AdminButton from "./Button";
import { cn } from "@/lib/utils";

type PaginationProps = {
  page: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  className?: string;
};

export function AdminPagination({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  className,
}: PaginationProps) {
  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);

  const canPrev = page > 1;
  const canNext = page < totalPages;

  function pageWindow() {
    const pages: (number | "…")[] = [];
    const show = 1;
    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= page - show && i <= page + show)
      ) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== "…") {
        pages.push("…");
      }
    }
    return pages;
  }

  return (
    <div className={cn("flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[var(--admin-border-soft)] px-4 py-3", className)}>
      <div className="text-[12px] text-[var(--admin-text-secondary)] tabular-nums">
        Showing <span className="text-[var(--admin-text)] font-medium">{start}</span>–
        <span className="text-[var(--admin-text)] font-medium">{end}</span> of{" "}
        <span className="text-[var(--admin-text)] font-medium">{totalItems}</span>
      </div>
      <div className="flex items-center gap-1">
        <AdminButton
          variant="ghost"
          size="icon"
          disabled={!canPrev}
          onClick={() => onPageChange(1)}
          aria-label="First page"
          leftIcon={<ChevronsLeft size={14} strokeWidth={2} />}
        />
        <AdminButton
          variant="ghost"
          size="icon"
          disabled={!canPrev}
          onClick={() => onPageChange(page - 1)}
          aria-label="Previous page"
          leftIcon={<ChevronLeft size={14} strokeWidth={2} />}
        />
        <div className="flex items-center gap-0.5 mx-1">
          {pageWindow().map((p, i) =>
            p === "…" ? (
              <span
                key={`e-${i}`}
                className="h-8 min-w-[32px] flex items-center justify-center text-[12px] text-[var(--admin-text-muted)]"
              >
                …
              </span>
            ) : (
              <button
                key={p}
                onClick={() => onPageChange(p)}
                aria-current={p === page ? "page" : undefined}
                className={cn(
                  "h-8 min-w-[32px] px-2 rounded-[4px] text-[12px] font-medium transition-colors tabular-nums",
                  p === page
                    ? "bg-[var(--admin-accent)] text-[#0B0C0F]"
                    : "text-[var(--admin-text-secondary)] hover:text-[var(--admin-text)] hover:bg-[var(--admin-surface-2)]"
                )}
              >
                {p}
              </button>
            )
          )}
        </div>
        <AdminButton
          variant="ghost"
          size="icon"
          disabled={!canNext}
          onClick={() => onPageChange(page + 1)}
          aria-label="Next page"
          leftIcon={<ChevronRight size={14} strokeWidth={2} />}
        />
        <AdminButton
          variant="ghost"
          size="icon"
          disabled={!canNext}
          onClick={() => onPageChange(totalPages)}
          aria-label="Last page"
          leftIcon={<ChevronsRight size={14} strokeWidth={2} />}
        />
      </div>
    </div>
  );
}
