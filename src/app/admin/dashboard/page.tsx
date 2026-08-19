"use client";

import { useState, useMemo } from "react";
import {
  CalendarDays,
  Users,
  TrendingUp,
  Clock,
  Edit2,
  Trash2,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { DEMO_STATS, DEMO_RESERVATIONS, Reservation } from "@/lib/demo-data";
import { PageHeader } from "@/components/admin-ui/PageHeader";
import { StatStrip, StatItem, AdminSection } from "@/components/admin-ui/Section";
import { DataTable, FilterTabs } from "@/components/admin-ui/Table";
import { ReservationStatusBadge } from "@/components/admin-ui/StatusBadge";
import AdminButton from "@/components/admin-ui/Button";
import Link from "next/link";
import { cn } from "@/lib/utils";

type StatusFilter = "all" | "pending" | "confirmed" | "completed" | "cancelled";

const TODAY = "2026-08-18";

export default function DashboardPage() {
  const pendingCount = DEMO_RESERVATIONS.filter(
    (r) => r.date === TODAY && r.status === "pending"
  ).length;

  const todayRevenue = DEMO_STATS.todayReservations * 1850;

  return (
    <div className="space-y-5">
      <PageHeader
        breadcrumbs={[{ label: "Admin" }, { label: "Dashboard", href: "/admin/dashboard" }]}
        title="Dashboard"
        description="A single view of today's service."
        actions={
          <>
            <AdminButton
              variant="ghost"
              size="sm"
              href="/admin/reports"
              rightIcon={<TrendingUp size={13} strokeWidth={2} />}
            >
              View reports
            </AdminButton>
            <AdminButton
              variant="primary"
              size="sm"
              href="/admin/reservations"
              leftIcon={<CalendarDays size={13} strokeWidth={2} />}
            >
              New reservation
            </AdminButton>
          </>
        }
      />

      {/* Stats strip — bordered grid, NOT cards */}
      <StatStrip>
        <StatItem
          label="Today's reservations"
          value={DEMO_STATS.todayReservations}
          meta={
            <span className="inline-flex items-center gap-1">
              <Users size={10} strokeWidth={2.5} />
              {DEMO_STATS.todayReservations * 3.4} expected guests
            </span>
          }
        />
        <StatItem
          label="Tables occupied"
          value={`${DEMO_STATS.activeTables} / ${DEMO_STATS.totalTables}`}
          meta={
            <span className="inline-flex items-center gap-1">
              <Clock size={10} strokeWidth={2.5} />
              {Math.round((DEMO_STATS.activeTables / DEMO_STATS.totalTables) * 100)}% occupancy
            </span>
          }
        />
        <StatItem
          label="Pending confirmation"
          value={pendingCount}
          meta={
            pendingCount > 0 ? (
              <span className="inline-flex items-center gap-1 text-[var(--admin-warning)]">
                <AlertTriangle size={10} strokeWidth={2.5} />
                Requires action
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[var(--admin-success)]">
                <CheckCircle2 size={10} strokeWidth={2.5} />
                Up to date
              </span>
            )
          }
        />
        <StatItem
          label="Today's revenue (est.)"
          value={`₹${todayRevenue.toLocaleString("en-IN")}`}
          meta={
            <span className="inline-flex items-center gap-1">
              <TrendingUp size={10} strokeWidth={2.5} />
              ₹1,850 avg / booking
            </span>
          }
        />
      </StatStrip>

      {/* Two column layout — reservations + side panel */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Main: Today's reservations */}
        <div className="xl:col-span-2 space-y-5">
          <AdminSection
            title="Today's Reservations"
            description={`${
              DEMO_RESERVATIONS.filter((r) => r.date === TODAY).length
            } bookings for ${TODAY}`}
            actions={
              <Link
                href="/admin/reservations"
                className="text-[11px] font-medium text-[var(--admin-accent)] hover:underline"
              >
                Manage all →
              </Link>
            }
          >
            <ReservationsTableForDate date={TODAY} />
          </AdminSection>

          {/* Upcoming (next 3 days) */}
          <AdminSection
            title="Upcoming Reservations"
            description="Next three days."
          >
            <ReservationsUpcoming />
          </AdminSection>
        </div>

        {/* Side: actions + attention items */}
        <div className="space-y-5">
          <AdminSection title="Quick actions" description="Shortcuts for daily tasks.">
            <div className="p-3 grid grid-cols-1 gap-1.5">
              {[
                {
                  label: "New reservation",
                  sub: "Walk-in booking or phone call",
                  href: "/admin/reservations",
                },
                {
                  label: "Update menu availability",
                  sub: "Mark items 86'd or change prices",
                  href: "/admin/menu",
                },
                {
                  label: "Review enquiries",
                  sub: `${
                    DEMO_RESERVATIONS.length + 4
                  } unread, 3 pending replies`,
                  href: "/admin/enquiries",
                },
                {
                  label: "Publish event",
                  sub: "Create a new promotion",
                  href: "/admin/events",
                },
              ].map((a) => (
                <Link
                  key={a.label}
                  href={a.href}
                  className="group flex items-start gap-3 px-3 py-2.5 rounded-[6px] border border-transparent hover:border-[var(--admin-border-soft)] hover:bg-[var(--admin-surface-2)]"
                >
                  <span className="mt-0.5 h-5 w-5 shrink-0 rounded-[4px] border border-[var(--admin-border)] bg-[var(--admin-bg)] flex items-center justify-center text-[var(--admin-text-muted)] group-hover:text-[var(--admin-text-secondary)]">
                    <TrendingUp size={10} strokeWidth={2.5} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[12px] font-medium text-[var(--admin-text)] leading-tight">
                      {a.label}
                    </div>
                    <div className="text-[11px] text-[var(--admin-text-muted)] mt-0.5 leading-relaxed">
                      {a.sub}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </AdminSection>

          <AdminSection
            title="Requires attention"
            description="Items that need action today."
          >
            <ul className="divide-y divide-[var(--admin-border-soft)]">
              {[
                {
                  tone: "warning" as const,
                  title: `${pendingCount} reservations pending confirmation`,
                  meta: "Front desk review",
                },
                {
                  tone: "neutral" as const,
                  title: "2 new enquiries",
                  meta: "Private events",
                },
                {
                  tone: "success" as const,
                  title: "All menu items synced",
                  meta: "4 min ago",
                },
              ].map((n, i) => (
                <li key={i} className="px-4 py-3 flex items-start gap-3">
                  <span
                    className={cn(
                      "mt-1 h-1.5 w-1.5 rounded-full shrink-0",
                      n.tone === "warning" && "bg-[var(--admin-warning)]",
                      n.tone === "success" && "bg-[var(--admin-success)]",
                      n.tone === "neutral" && "bg-[var(--admin-info)]"
                    )}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] text-[var(--admin-text)] leading-snug">
                      {n.title}
                    </p>
                    <p className="text-[11px] text-[var(--admin-text-muted)] mt-0.5">
                      {n.meta}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </AdminSection>
        </div>
      </div>
    </div>
  );
}

/* ─── Inline table for today ───────────────────────────────────── */
function ReservationsTableForDate({ date }: { date: string }) {
  const [filter, setFilter] = useState<StatusFilter>("all");
  const rows = useMemo(
    () => DEMO_RESERVATIONS.filter((r) => r.date === date),
    [date]
  );
  const filtered = useMemo(
    () => (filter === "all" ? rows : rows.filter((r) => r.status === filter)),
    [rows, filter]
  );

  const counts = useMemo(() => {
    const base: Record<StatusFilter, number> = {
      all: rows.length,
      pending: 0,
      confirmed: 0,
      completed: 0,
      cancelled: 0,
    };
    rows.forEach((r) => {
      base[r.status as StatusFilter] = (base[r.status as StatusFilter] || 0) + 1;
    });
    return base;
  }, [rows]);

  return (
    <div>
      <div className="px-4 py-2.5 flex items-center justify-between border-b border-[var(--admin-border-soft)]">
        <FilterTabs<StatusFilter>
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: `All (${counts.all})` },
            { value: "pending", label: `Pending (${counts.pending})` },
            { value: "confirmed", label: `Confirmed (${counts.confirmed})` },
            { value: "completed", label: `Completed (${counts.completed})` },
            { value: "cancelled", label: `Cancelled (${counts.cancelled})` },
          ]}
        />
      </div>
      <DataTable<Reservation>
        rows={filtered}
        rowKey={(r) => r.id}
        emptyState={
          <div className="text-[12.5px] text-[var(--admin-text-secondary)]">
            No {filter !== "all" ? filter : ""} reservations for today.
          </div>
        }
        columns={[
          {
            key: "guest",
            header: "Guest",
            cell: (r) => (
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="h-7 w-7 shrink-0 rounded-[4px] bg-[var(--admin-surface-2)] border border-[var(--admin-border)] flex items-center justify-center text-[10px] font-semibold text-[var(--admin-text-secondary)] uppercase">
                  {initials(r.name)}
                </span>
                <div className="min-w-0">
                  <div className="text-[13px] font-medium text-[var(--admin-text)] truncate leading-tight">
                    {r.name}
                  </div>
                  <div className="text-[11px] text-[var(--admin-text-muted)] mt-0.5 tabular-nums truncate">
                    {r.phone}
                  </div>
                </div>
              </div>
            ),
          },
          {
            key: "time",
            header: "Time",
            width: "100px",
            cell: (r) => (
              <span className="text-[12.5px] tabular-nums text-[var(--admin-text)]">
                {formatTime(r.time)}
              </span>
            ),
          },
          {
            key: "pax",
            header: "Pax",
            width: "70px",
            align: "center",
            cell: (r) => (
              <span className="inline-flex items-center justify-center h-6 min-w-[36px] px-1.5 rounded-[4px] bg-[var(--admin-surface-2)] border border-[var(--admin-border-soft)] text-[11px] tabular-nums text-[var(--admin-text-secondary)] font-medium">
                {r.guests}
              </span>
            ),
          },
          {
            key: "table",
            header: "Table",
            width: "90px",
            cell: (r) => (
              <span className="mono text-[11.5px] tabular-nums text-[var(--admin-text-secondary)]">
                {r.table}
              </span>
            ),
          },
          {
            key: "status",
            header: "Status",
            width: "120px",
            cell: (r) => <ReservationStatusBadge status={r.status} />,
          },
          {
            key: "actions",
            header: "",
            width: "80px",
            align: "right",
            cell: () => (
              <div className="flex items-center justify-end gap-1">
                <button
                  className="h-7 w-7 rounded-[4px] text-[var(--admin-text-muted)] hover:text-[var(--admin-text)] hover:bg-[var(--admin-surface-2)] inline-flex items-center justify-center border border-transparent hover:border-[var(--admin-border)]"
                  aria-label="Edit reservation"
                >
                  <Edit2 size={13} strokeWidth={2} />
                </button>
                <button
                  className="h-7 w-7 rounded-[4px] text-[var(--admin-danger)]/70 hover:text-[var(--admin-danger)] hover:bg-[var(--admin-danger-soft)] inline-flex items-center justify-center border border-transparent hover:border-[var(--admin-danger-border)]"
                  aria-label="Cancel reservation"
                >
                  <Trash2 size={13} strokeWidth={2} />
                </button>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}

function ReservationsUpcoming() {
  const rows = DEMO_RESERVATIONS.filter(
    (r) => r.date !== TODAY && r.status !== "cancelled"
  )
    .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))
    .slice(0, 6);

  return (
    <DataTable<Reservation>
      rows={rows}
      rowKey={(r) => r.id}
      emptyState={<div className="text-[12.5px] text-[var(--admin-text-secondary)]">No upcoming reservations.</div>}
      columns={[
        {
          key: "date",
          header: "Date",
          width: "130px",
          cell: (r) => (
            <div>
              <div className="text-[12.5px] font-medium text-[var(--admin-text)] tabular-nums">
                {formatDateShort(r.date)}
              </div>
              <div className="text-[11px] text-[var(--admin-text-muted)] tabular-nums mt-0.5">
                {formatTime(r.time)}
              </div>
            </div>
          ),
        },
        {
          key: "guest",
          header: "Guest",
          cell: (r) => (
            <div className="min-w-0">
              <div className="text-[13px] font-medium text-[var(--admin-text)] truncate leading-tight">
                {r.name}
              </div>
              <div className="text-[11px] text-[var(--admin-text-muted)] mt-0.5">
                {r.guests} guests · {r.table}
              </div>
            </div>
          ),
        },
        {
          key: "notes",
          header: "Notes",
          cell: (r) => (
            <p className="text-[12px] text-[var(--admin-text-secondary)] line-clamp-1">
              {r.notes || <span className="text-[var(--admin-text-muted)]">—</span>}
            </p>
          ),
        },
        {
          key: "status",
          header: "Status",
          width: "120px",
          align: "right",
          cell: (r) => (
            <div className="flex justify-end">
              <ReservationStatusBadge status={r.status} />
            </div>
          ),
        },
      ]}
    />
  );
}

/* ─── Utility helpers ──────────────────────────────────────────── */
function initials(name: string) {
  return name
    .split(/\s+/)
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function formatTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const hour12 = ((h + 11) % 12) + 1;
  return `${hour12}:${String(m).padStart(2, "0")} ${ampm}`;
}

function formatDateShort(d: string) {
  const date = new Date(d + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

