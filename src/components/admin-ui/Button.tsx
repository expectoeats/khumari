import Link from "next/link";
import { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "icon";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
  title?: string;
  "aria-label"?: string;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  onClick?: () => void;
  type?: never;
  form?: never;
};

export type AdminButtonProps = ButtonAsButton | ButtonAsLink;

const base =
  "inline-flex items-center justify-center gap-2 font-medium select-none border cursor-pointer disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--admin-accent)] text-[#0B0C0F] border-transparent hover:bg-[var(--admin-accent-hover)]",
  secondary:
    "bg-[var(--admin-surface)] text-[var(--admin-text)] border-[var(--admin-border)] hover:bg-[var(--admin-surface-2)] hover:border-[var(--admin-border)]",
  ghost:
    "bg-transparent text-[var(--admin-text-secondary)] border-transparent hover:bg-[var(--admin-surface-2)] hover:text-[var(--admin-text)]",
  danger:
    "bg-transparent text-[var(--admin-danger)] border-[var(--admin-danger-border)] hover:bg-[var(--admin-danger-soft)]",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-xs rounded-[4px]",
  md: "h-9 px-3.5 text-[13px] rounded-[6px]",
  icon: "h-8 w-8 rounded-[4px] p-0",
};

const AdminButton = forwardRef<HTMLButtonElement | HTMLAnchorElement, AdminButtonProps>(
  function AdminButton(props, ref) {
    const {
      variant = "secondary",
      size = "md",
      loading = false,
      disabled = false,
      leftIcon,
      rightIcon,
      className,
      children,
    } = props;

    const classes = cn(base, variants[variant], sizes[size], className);
    const content = (
      <>
        {loading ? (
          <Loader2 size={14} className="animate-spin" strokeWidth={2} />
        ) : (
          leftIcon
        )}
        {children && <span className={size === "icon" ? "sr-only" : ""}>{children}</span>}
        {!loading && rightIcon}
      </>
    );

    if ("href" in props && props.href !== undefined) {
      const { href, target, onClick, title } = props;
      const ariaLabel = props["aria-label"];
      return (
        <Link
          ref={ref as React.ForwardedRef<HTMLAnchorElement>}
          href={href}
          target={target}
          onClick={onClick}
          title={title}
          aria-label={ariaLabel}
          className={classes}
          aria-disabled={disabled || loading}
          tabIndex={disabled || loading ? -1 : 0}
          onClickCapture={(e) => {
            if (disabled || loading) e.preventDefault();
          }}
        >
          {content}
        </Link>
      );
    }

    const { onClick, type, form, name, value, title } = props as ButtonAsButton;
    const ariaLabel = (props as ButtonAsButton)["aria-label"];
    return (
      <button
        ref={ref as React.ForwardedRef<HTMLButtonElement>}
        type={type ?? "button"}
        onClick={onClick}
        title={title}
        aria-label={ariaLabel}
        disabled={disabled || loading}
        form={form}
        name={name}
        value={value}
        className={classes}
      >
        {content}
      </button>
    );
  }
);

export default AdminButton;
