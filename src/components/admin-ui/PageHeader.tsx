import Link from "next/link";
import { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href?: string };

type PageHeaderProps = {
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
  actions?: ReactNode;
  className?: string;
};

export function PageHeader({ title, description, breadcrumbs, actions, className }: PageHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-4 md:flex-row md:items-start md:justify-between", className)}>
      <div className="min-w-0">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-2.5">
            <ol className="flex items-center gap-1 text-[11px] text-[var(--admin-text-muted)]">
              {breadcrumbs.map((crumb, i) => {
                const isLast = i === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label + i} className="flex items-center gap-1">
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="hover:text-[var(--admin-text-secondary)] transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className={isLast ? "text-[var(--admin-text-secondary)]" : ""}>
                        {crumb.label}
                      </span>
                    )}
                    {!isLast && <ChevronRight size={11} strokeWidth={2.25} className="text-[var(--admin-text-muted)]" />}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}
        <h1 className="text-[18px] font-semibold tracking-tight text-[var(--admin-text)] leading-tight">
          {title}
        </h1>
        {description && (
          <p className="text-[13px] text-[var(--admin-text-secondary)] mt-1.5 leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2 flex-shrink-0">{actions}</div>}
    </div>
  );
}
