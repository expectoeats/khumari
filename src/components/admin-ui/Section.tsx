import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  title?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  bordered?: boolean;
};

export function AdminSection({
  title,
  description,
  actions,
  children,
  className,
  bodyClassName,
  bordered = true,
}: SectionProps) {
  return (
    <section
      className={cn(
        "rounded-[8px] overflow-hidden",
        bordered ? "border border-[var(--admin-border-soft)] bg-[var(--admin-surface)]" : "",
        className
      )}
    >
      {(title || actions) && (
        <div className="flex items-start justify-between gap-4 px-5 py-3.5 border-b border-[var(--admin-border-soft)]">
          <div className="min-w-0">
            {title && (
              <h3 className="text-[13px] font-semibold uppercase tracking-wide text-[var(--admin-text)] leading-tight">
                {title}
              </h3>
            )}
            {description && (
              <p className="text-[12px] text-[var(--admin-text-secondary)] mt-1 leading-relaxed">
                {description}
              </p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2 flex-shrink-0">{actions}</div>}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

/* ─── Stat Row — compact horizontal metric, NOT a card grid ───── */
export function StatStrip({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--admin-border-soft)] rounded-[8px] overflow-hidden border border-[var(--admin-border-soft)]">
      {children}
    </div>
  );
}

export function StatItem({
  label,
  value,
  meta,
}: {
  label: string;
  value: ReactNode;
  meta?: ReactNode;
}) {
  return (
    <div className="bg-[var(--admin-surface)] px-4 py-3.5">
      <div className="text-[10px] font-medium uppercase tracking-wider text-[var(--admin-text-muted)]">
        {label}
      </div>
      <div className="mt-1 text-[18px] font-semibold tracking-tight text-[var(--admin-text)] leading-tight tabular-nums">
        {value}
      </div>
      {meta && (
        <div className="mt-1 text-[11px] text-[var(--admin-text-secondary)] tabular-nums">
          {meta}
        </div>
      )}
    </div>
  );
}
