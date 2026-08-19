import { cn } from "@/lib/utils";
import { Check, Clock, AlertCircle, X, Eye, EyeOff, Shield, UserCog, User, Circle } from "lucide-react";

type Tone = "success" | "warning" | "danger" | "info" | "neutral" | "accent";

const toneStyles: Record<Tone, { bg: string; text: string; border: string; dot: string }> = {
  success: {
    bg: "bg-[var(--admin-success-soft)]",
    text: "text-[var(--admin-success)]",
    border: "border-[var(--admin-success-border)]",
    dot: "bg-[var(--admin-success)]",
  },
  warning: {
    bg: "bg-[var(--admin-warning-soft)]",
    text: "text-[var(--admin-warning)]",
    border: "border-[var(--admin-warning-border)]",
    dot: "bg-[var(--admin-warning)]",
  },
  danger: {
    bg: "bg-[var(--admin-danger-soft)]",
    text: "text-[var(--admin-danger)]",
    border: "border-[var(--admin-danger-border)]",
    dot: "bg-[var(--admin-danger)]",
  },
  info: {
    bg: "bg-[var(--admin-info-soft)]",
    text: "text-[var(--admin-info)]",
    border: "border-[var(--admin-info-border)]",
    dot: "bg-[var(--admin-info)]",
  },
  neutral: {
    bg: "bg-[var(--admin-surface-2)]",
    text: "text-[var(--admin-text-secondary)]",
    border: "border-[var(--admin-border)]",
    dot: "bg-[var(--admin-text-muted)]",
  },
  accent: {
    bg: "bg-[var(--admin-accent-soft)]",
    text: "text-[var(--admin-accent)]",
    border: "border-[var(--admin-accent-border)]",
    dot: "bg-[var(--admin-accent)]",
  },
};

type StatusBadgeProps = {
  tone: Tone;
  children: React.ReactNode;
  dot?: boolean;
  icon?: React.ReactNode;
  className?: string;
};

export function StatusBadge({ tone, children, dot = true, icon, className }: StatusBadgeProps) {
  const s = toneStyles[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 h-6 px-2 border rounded-[4px] text-[11px] font-medium whitespace-nowrap",
        s.bg,
        s.text,
        s.border,
        className
      )}
    >
      {icon ?? (dot ? <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} /> : null)}
      {children}
    </span>
  );
}

/* ─── Reservation status preset ─────────────────────── */
export function ReservationStatusBadge({ status }: { status: "pending" | "confirmed" | "completed" | "cancelled" }) {
  const map = {
    pending: { tone: "warning" as Tone, label: "Pending", icon: <Clock size={10} strokeWidth={2.25} /> },
    confirmed: { tone: "success" as Tone, label: "Confirmed", icon: <Check size={10} strokeWidth={2.5} /> },
    completed: { tone: "info" as Tone, label: "Completed", icon: <Check size={10} strokeWidth={2.5} /> },
    cancelled: { tone: "danger" as Tone, label: "Cancelled", icon: <X size={10} strokeWidth={2.5} /> },
  };
  const cfg = map[status];
  return (
    <StatusBadge tone={cfg.tone} icon={cfg.icon} dot={false}>
      {cfg.label}
    </StatusBadge>
  );
}

/* ─── Enquiry status preset ─────────────────────── */
export function EnquiryStatusBadge({ status }: { status: "unread" | "read" | "resolved" }) {
  const map = {
    unread: { tone: "warning" as Tone, label: "Unread", icon: <Circle size={8} fill="currentColor" strokeWidth={0} /> },
    read: { tone: "info" as Tone, label: "Read", icon: <Eye size={10} strokeWidth={2} /> },
    resolved: { tone: "success" as Tone, label: "Resolved", icon: <Check size={10} strokeWidth={2.5} /> },
  };
  const cfg = map[status];
  return (
    <StatusBadge tone={cfg.tone} icon={cfg.icon} dot={false}>
      {cfg.label}
    </StatusBadge>
  );
}

/* ─── Event status preset ─────────────────────── */
export function EventStatusBadge({ status }: { status: "published" | "draft" | "disabled" }) {
  const map = {
    published: { tone: "success" as Tone, label: "Published", icon: <Eye size={10} strokeWidth={2} /> },
    draft: { tone: "warning" as Tone, label: "Draft", icon: <Clock size={10} strokeWidth={2.25} /> },
    disabled: { tone: "neutral" as Tone, label: "Disabled", icon: <EyeOff size={10} strokeWidth={2} /> },
  };
  const cfg = map[status];
  return (
    <StatusBadge tone={cfg.tone} icon={cfg.icon} dot={false}>
      {cfg.label}
    </StatusBadge>
  );
}

/* ─── User role preset ─────────────────────── */
export function RoleBadge({ role }: { role: "admin" | "manager" | "receptionist" }) {
  const map = {
    admin: { tone: "accent" as Tone, label: "Admin", icon: <Shield size={10} strokeWidth={2.25} /> },
    manager: { tone: "info" as Tone, label: "Manager", icon: <UserCog size={10} strokeWidth={2} /> },
    receptionist: { tone: "neutral" as Tone, label: "Receptionist", icon: <User size={10} strokeWidth={2} /> },
  };
  const cfg = map[role];
  return (
    <StatusBadge tone={cfg.tone} icon={cfg.icon} dot={false}>
      {cfg.label}
    </StatusBadge>
  );
}

/* ─── Availability toggle preset ─────────────────────── */
export function AvailabilityBadge({ available }: { available: boolean }) {
  return available ? (
    <StatusBadge tone="success" icon={<Check size={10} strokeWidth={2.5} />} dot={false}>
      Available
    </StatusBadge>
  ) : (
    <StatusBadge tone="danger" icon={<AlertCircle size={10} strokeWidth={2} />} dot={false}>
      Unavailable
    </StatusBadge>
  );
}

/* ─── Active/inactive preset ─────────────────────── */
export function ActiveBadge({ active }: { active: boolean }) {
  return active ? (
    <StatusBadge tone="success" icon={<Check size={10} strokeWidth={2.5} />} dot={false}>
      Active
    </StatusBadge>
  ) : (
    <StatusBadge tone="neutral" icon={<EyeOff size={10} strokeWidth={2} />} dot={false}>
      Inactive
    </StatusBadge>
  );
}
