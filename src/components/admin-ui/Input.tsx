import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react";

const inputBase =
  "w-full bg-[var(--admin-surface)] border border-[var(--admin-border)] text-[var(--admin-text)] placeholder:text-[var(--admin-text-muted)] " +
  "rounded-[6px] px-3 h-9 text-[13px] leading-tight " +
  "hover:border-[color-mix(in_srgb,var(--admin-border)_85%,var(--admin-text-muted))] " +
  "focus:outline-none focus:border-[var(--admin-accent)] " +
  "disabled:opacity-50 disabled:cursor-not-allowed";

/* ─────────────── Text Input ─────────────── */
type AdminInputProps = InputHTMLAttributes<HTMLInputElement> & {
  leftIcon?: ReactNode;
};

export const AdminInput = forwardRef<HTMLInputElement, AdminInputProps>(
  function AdminInput({ className, leftIcon, ...props }, ref) {
    if (leftIcon) {
      return (
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--admin-text-muted)] pointer-events-none flex items-center">
            {leftIcon}
          </span>
          <input ref={ref} className={cn(inputBase, "pl-8", className)} {...props} />
        </div>
      );
    }
    return <input ref={ref} className={cn(inputBase, className)} {...props} />;
  }
);


/* ─────────────── Search Input ─────────────── */
type SearchInputProps = InputHTMLAttributes<HTMLInputElement> & {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  containerClassName?: string;
};

export function AdminSearchInput({
  value,
  onChange,
  placeholder = "Search…",
  containerClassName,
  className,
  ...rest
}: SearchInputProps) {
  return (
    <div className={cn("relative", containerClassName)}>
      <Search
        size={14}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--admin-text-muted)] pointer-events-none"
        strokeWidth={2}
      />
      <input
        {...rest}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={cn(inputBase, "pl-8 pr-3", className)}
      />
    </div>
  );
}

/* ─────────────── Textarea ─────────────── */
export const AdminTextarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  function AdminTextarea({ className, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        className={cn(
          "w-full bg-[var(--admin-surface)] border border-[var(--admin-border)] text-[var(--admin-text)] placeholder:text-[var(--admin-text-muted)] " +
            "rounded-[6px] px-3 py-2 text-[13px] leading-relaxed " +
            "hover:border-[color-mix(in_srgb,var(--admin-border)_85%,var(--admin-text-muted))] " +
            "focus:outline-none focus:border-[var(--admin-accent)] " +
            "disabled:opacity-50 disabled:cursor-not-allowed resize-y min-h-[88px]",
          className
        )}
        {...props}
      />
    );
  }
);

/* ─────────────── Select ─────────────── */
export const AdminSelect = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  function AdminSelect({ className, children, ...props }, ref) {
    return (
      <select
        ref={ref}
        className={cn(inputBase, "appearance-none pr-8 bg-[length:14px_14px] bg-[right_10px_center] bg-no-repeat bg-[var(--admin-surface)]", className)}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%238F8A83' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")",
        }}
        {...props}
      >
        {children}
      </select>
    );
  }
);

/* ─────────────── Field group (label + helper + input) ─────────────── */
type FieldProps = {
  label: string;
  required?: boolean;
  helper?: string;
  error?: string;
  children: ReactNode;
  className?: string;
  htmlFor?: string;
};

export function AdminField({ label, required, helper, error, children, className, htmlFor }: FieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label
        htmlFor={htmlFor}
        className="flex items-center gap-1 text-[11px] font-medium uppercase tracking-wide text-[var(--admin-text-secondary)]"
      >
        {label}
        {required && <span className="text-[var(--admin-danger)]">*</span>}
      </label>
      {children}
      {error ? (
        <p className="text-[11px] text-[var(--admin-danger)]">{error}</p>
      ) : helper ? (
        <p className="text-[11px] text-[var(--admin-text-muted)]">{helper}</p>
      ) : null}
    </div>
  );
}
