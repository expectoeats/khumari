import { ReactNode } from "react";
import { Inbox } from "lucide-react";
import { cn } from "@/lib/utils";

type EmptyStateProps = {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  secondaryAction?: ReactNode;
  className?: string;
};

export function EmptyState({
  title,
  description,
  icon,
  action,
  secondaryAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-16 px-6 text-center",
        className
      )}
    >
      <div className="h-10 w-10 rounded-[6px] flex items-center justify-center border border-[var(--admin-border)] bg-[var(--admin-surface-2)] text-[var(--admin-text-muted)] mb-4">
        {icon ?? <Inbox size={18} strokeWidth={1.75} />}
      </div>
      <h3 className="text-[14px] font-semibold text-[var(--admin-text)] leading-tight">
        {title}
      </h3>
      {description && (
        <p className="mt-1.5 text-[13px] text-[var(--admin-text-secondary)] max-w-sm leading-relaxed">
          {description}
        </p>
      )}
      {(action || secondaryAction) && (
        <div className="mt-5 flex items-center gap-2">
          {secondaryAction}
          {action}
        </div>
      )}
    </div>
  );
}
