"use client";

import { useMemo, useState } from "react";
import {
  CalendarDays,
  IndianRupee,
  Users,
  Clock,
  Download,
  BarChart3,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  DEMO_MONTHLY_BOOKINGS,
  DEMO_PEAK_HOURS,
  DEMO_POPULAR_ITEMS,
  DEMO_RESERVATIONS,
} from "@/lib/demo-data";
import { PageHeader } from "@/components/admin-ui/PageHeader";
import AdminButton from "@/components/admin-ui/Button";
import { AdminToolbar, FilterTabs, DataTable, type Column } from "@/components/admin-ui/Table";
import { AdminSection, StatStrip, StatItem } from "@/components/admin-ui/Section";
import { ReservationStatusBadge, StatusBadge } from "@/components/admin-ui/StatusBadge";
import { cn } from "@/lib/utils";

type Period = "weekly" | "monthly" | "yearly";

type ReportChartRow = {
  day?: string;
  month?: string;
  year?: string;
  bookings: number;
  revenue: number;
};

const PERIOD_OPTIONS: { value: Period; label: React.ReactNode }[] = [
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

const WEEKLY_DATA: ReportChartRow[] = [
  { day: "Mon", bookings: 18, revenue: 24500 },
  { day: "Tue", bookings: 14, revenue: 19200 },
  { day: "Wed", bookings: 22, revenue: 31800 },
  { day: "Thu", bookings: 20, revenue: 27600 },
  { day: "Fri", bookings: 32, revenue: 45200 },
  { day: "Sat", bookings: 38, revenue: 52400 },
  { day: "Sun", bookings: 35, revenue: 48900 },
];

const YEARLY_DATA: ReportChartRow[] = [
  { year: "2022", bookings: 1420, revenue: 1820000 },
  { year: "2023", bookings: 1890, revenue: 2450000 },
  { year: "2024", bookings: 2340, revenue: 3120000 },
  { year: "2025", bookings: 2780, revenue: 3840000 },
  { year: "2026", bookings: 2480, revenue: 3560000 },
];

const DAY_OF_WEEK_DATA = [
  { name: "Mon", value: 12 },
  { name: "Tue", value: 10 },
  { name: "Wed", value: 14 },
  { name: "Thu", value: 13 },
  { name: "Fri", value: 22 },
  { name: "Sat", value: 28 },
  { name: "Sun", value: 25 },
];

const TOP_TABLES = [
  { table: "T-6", bookings: 48, revenue: 67200 },
  { table: "T-3", bookings: 42, revenue: 58800 },
  { table: "T-1", bookings: 38, revenue: 53200 },
  { table: "T-8", bookings: 35, revenue: 49000 },
  { table: "T-2", bookings: 32, revenue: 44800 },
];

const REVENUE_BY_CATEGORY = [
  { name: "Mains", revenue: 128000, color: "#E5CFBD" },
  { name: "Starters", revenue: 78400, color: "#B8924F" },
  { name: "Drinks", revenue: 42000, color: "#8B7355" },
  { name: "Desserts", revenue: 36100, color: "#6B5740" },
];

const CATEGORY_MAX = REVENUE_BY_CATEGORY[0].revenue;

const STATUS_SUMMARY = [
  {
    label: "Confirmed",
    count: DEMO_RESERVATIONS.filter((r) => r.status === "confirmed").length,
    tone: "success" as const,
  },
  {
    label: "Pending",
    count: DEMO_RESERVATIONS.filter((r) => r.status === "pending").length,
    tone: "warning" as const,
  },
  {
    label: "Completed",
    count: DEMO_RESERVATIONS.filter((r) => r.status === "completed").length,
    tone: "info" as const,
  },
  {
    label: "Cancelled",
    count: DEMO_RESERVATIONS.filter((r) => r.status === "cancelled").length,
    tone: "danger" as const,
  },
];

const STATIC_CLASS_BY_TONE: Record<string, string> = {
  success:
    "bg-[var(--admin-success-soft)] text-[var(--admin-success)] border-[var(--admin-success-border)]",
  warning:
    "bg-[var(--admin-warning-soft)] text-[var(--admin-warning)] border-[var(--admin-warning-border)]",
  info: "bg-[var(--admin-info-soft)] text-[var(--admin-info)] border-[var(--admin-info-border)]",
  danger:
    "bg-[var(--admin-danger-soft)] text-[var(--admin-danger)] border-[var(--admin-danger-border)]",
};

const rupee = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function ReportsPage() {
  const [period, setPeriod] = useState<Period>("monthly");

  const chartData: ReportChartRow[] = useMemo(() => {
    if (period === "weekly") return WEEKLY_DATA;
    if (period === "monthly") return DEMO_MONTHLY_BOOKINGS.map((i) => ({ month: i.month, bookings: i.bookings, revenue: i.revenue }));
    return YEARLY_DATA;
  }, [period]);

  const xKey = period === "weekly" ? "day" : period === "monthly" ? "month" : "year";

  const totals = useMemo(() => {
    const sumB = chartData.reduce((s, d) => s + d.bookings, 0);
    const sumR = chartData.reduce((s, d) => s + d.revenue, 0);
    const denom = chartData.length || 1;
    return {
      bookings: sumB,
      revenue: sumR,
      avgBookings: Math.round(sumB / denom),
      avgRevenue: Math.round(sumR / denom),
    };
  }, [chartData]);

  const statusTotal = STATUS_SUMMARY.reduce((s, x) => s + x.count, 0) || 1;

  const periodLabel =
    period === "weekly" ? "this week" : period === "monthly" ? "last 6 months" : "last 5 years";

  /* ─────── Recharts Tooltip ─────── */
  function ReportTooltip({
    active,
    payload,
    label,
  }: {
    active?: boolean;
    payload?: { value: number; name: string; color: string }[];
    label?: string;
  }) {
    if (!active || !payload?.length) return null;
    return (
      <div className="px-3 py-2 rounded-[6px] bg-[var(--admin-surface)] border border-[var(--admin-border)] text-[12px] shadow-xl">
        <p className="text-[var(--admin-text-muted)] mb-1 font-medium">{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }} className="font-medium tabular-nums">
            {p.name === "revenue" ? rupee(p.value) : `${p.value.toLocaleString("en-IN")} bookings`}
          </p>
        ))}
      </div>
    );
  }

  function PieTooltip({
    active,
    payload,
  }: {
    active?: boolean;
    payload?: { payload: { name: string; revenue: number; color: string } }[];
  }) {
    if (!active || !payload?.[0]?.payload) return null;
    const d = payload[0].payload;
    return (
      <div className="px-3 py-2 rounded-[6px] bg-[var(--admin-surface)] border border-[var(--admin-border)] text-[12px] shadow-xl">
        <p style={{ color: d.color }} className="font-medium">
          {d.name}
        </p>
        <p className="text-[var(--admin-text)] tabular-nums">{rupee(d.revenue)}</p>
      </div>
    );
  }

  function BarTooltip({
    active,
    payload,
    label,
  }: {
    active?: boolean;
    payload?: { value: number; name: string }[];
    label?: string;
  }) {
    if (!active || !payload?.length) return null;
    return (
      <div className="px-3 py-2 rounded-[6px] bg-[var(--admin-surface)] border border-[var(--admin-border)] text-[12px] shadow-xl">
        <p className="text-[var(--admin-text-muted)] font-medium mb-1">{label}</p>
        <p className="text-[var(--admin-text)] tabular-nums">
          {payload[0].value.toLocaleString("en-IN")} {payload[0].name === "value" ? "bookings" : payload[0].name}
        </p>
      </div>
    );
  }

  const topItemMax = DEMO_POPULAR_ITEMS[0]?.orders || 1;
  const topTableMax = TOP_TABLES[0]?.bookings || 1;

  /* ─────── Reservation summary columns ─────── */
  const summaryCols: Column<(typeof STATUS_SUMMARY)[number]>[] = [
    {
      key: "label",
      header: "Status",
      cell: (s) => <StatusBadge tone={s.tone}>{s.label}</StatusBadge>,
    },
    {
      key: "count",
      header: "Count",
      align: "right",
      cell: (s) => (
        <span className="text-[13px] font-semibold tabular-nums text-[var(--admin-text)]">
          {s.count}
        </span>
      ),
    },
    {
      key: "share",
      header: "Share",
      className: "min-w-[180px]",
      cell: (s) => {
        const pct = Math.round((s.count / statusTotal) * 100);
        return (
          <div className="flex items-center gap-3">
            <div className="flex-1 h-1.5 rounded-full bg-[var(--admin-surface-2)] overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--admin-accent)]"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-[11px] tabular-nums text-[var(--admin-text-secondary)] w-10 text-right">
              {pct}%
            </span>
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        breadcrumbs={[{ label: "Admin", href: "/admin/dashboard" }, { label: "Insights" }, { label: "Reports" }]}
        title="Reports & Analytics"
        description="Bookings, revenue, and operations performance broken down by time, category and service."
        actions={
          <AdminButton
            variant="secondary"
            size="md"
            leftIcon={<Download size={14} strokeWidth={2} />}
          >
            Export CSV
          </AdminButton>
        }
      />

      <StatStrip>
        <StatItem
          label={`Avg Bookings / ${period === "yearly" ? "year" : period === "monthly" ? "month" : "day"}`}
          value={totals.avgBookings}
          meta={
            <span className="inline-flex items-center gap-1 text-[var(--admin-success)]">
              <TrendingUp size={11} strokeWidth={2.25} />
              +12% vs last {period === "yearly" ? "year" : period === "monthly" ? "month" : "week"}
            </span>
          }
        />
        <StatItem
          label={`Avg Revenue / ${period === "yearly" ? "year" : period === "monthly" ? "month" : "day"}`}
          value={rupee(totals.avgRevenue)}
          meta={
            <span className="inline-flex items-center gap-1 text-[var(--admin-success)]">
              <TrendingUp size={11} strokeWidth={2.25} />
              +8% vs prior
            </span>
          }
        />
        <StatItem
          label="Avg Party Size"
          value="3.4"
          meta={
            <span className="inline-flex items-center gap-1 text-[var(--admin-danger)]">
              <TrendingDown size={11} strokeWidth={2.25} />
              -2% vs prior
            </span>
          }
        />
        <StatItem label="Peak Hour" value="8:00 PM" meta="52 avg bookings" />
      </StatStrip>

      <AdminToolbar>
        <div className="flex flex-wrap items-center gap-2">
          <FilterTabs<Period> value={period} onChange={setPeriod} options={PERIOD_OPTIONS} />
        </div>
      </AdminToolbar>

      {/* ─────── Main Trends Chart ─────── */}
      <AdminSection
        title="Booking & Revenue Trends"
        description={`Performance over ${periodLabel}.`}
        bodyClassName="px-4 py-4"
        actions={
          <div className="flex items-center gap-4 text-[11px] text-[var(--admin-text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--admin-accent)]" />
              Bookings
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#B8924F]" />
              Revenue
            </span>
          </div>
        }
      >
        <div style={{ width: "100%", height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="adminBookingsFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E5CFBD" stopOpacity={0.18} />
                  <stop offset="100%" stopColor="#E5CFBD" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="adminRevenueFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#B8924F" stopOpacity={0.18} />
                  <stop offset="100%" stopColor="#B8924F" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--admin-border-soft)" vertical={false} />
              <XAxis
                dataKey={xKey}
                tick={{ fill: "var(--admin-text-muted)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "var(--admin-text-muted)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={50}
              />
              <Tooltip content={<ReportTooltip />} cursor={{ stroke: "var(--admin-border)", strokeDasharray: "3 3" }} />
              <Area
                type="monotone"
                dataKey="bookings"
                stroke="#E5CFBD"
                strokeWidth={1.75}
                fill="url(#adminBookingsFill)"
                name="bookings"
                dot={false}
                activeDot={{ r: 3, fill: "#E5CFBD", stroke: "#0B0C0F", strokeWidth: 1.5 }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#B8924F"
                strokeWidth={1.75}
                fill="url(#adminRevenueFill)"
                name="revenue"
                dot={false}
                activeDot={{ r: 3, fill: "#B8924F", stroke: "#0B0C0F", strokeWidth: 1.5 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </AdminSection>

      {/* ─────── 2-col: Category donut + Day-of-week bars ─────── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <AdminSection
          title="Revenue by Menu Category"
          description="Share of total revenue attributed to each category."
          bodyClassName="px-4 py-4"
        >
          <div className="flex items-center gap-6">
            <div style={{ width: 160, height: 160, flexShrink: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={REVENUE_BY_CATEGORY}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="revenue"
                    strokeWidth={0}
                  >
                    {REVENUE_BY_CATEGORY.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<PieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 min-w-0 space-y-3">
              {REVENUE_BY_CATEGORY.map((item) => {
                const pct = Math.round((item.revenue / CATEGORY_MAX) * 100);
                return (
                  <div key={item.name}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="inline-flex items-center gap-2 text-[12px] text-[var(--admin-text)]">
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                        {item.name}
                      </span>
                      <span className="text-[12px] font-medium tabular-nums text-[var(--admin-text)]">
                        {rupee(item.revenue)}
                      </span>
                    </div>
                    <div className="h-1.5 bg-[var(--admin-surface-2)] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${pct}%`, backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </AdminSection>

        <AdminSection
          title="Bookings by Day of Week"
          description="Which days drive the most covers."
          bodyClassName="px-4 py-4"
        >
          <div style={{ width: "100%", height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DAY_OF_WEEK_DATA} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--admin-border-soft)" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "var(--admin-text-muted)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "var(--admin-text-muted)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={40}
                />
                <Tooltip content={<BarTooltip />} cursor={{ fill: "var(--admin-surface-2)" }} />
                <Bar
                  dataKey="value"
                  fill="var(--admin-accent)"
                  radius={[4, 4, 0, 0]}
                  name="bookings"
                  barSize={22}
                  opacity={0.9}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AdminSection>
      </div>

      {/* ─────── 3-col: Peak hours / Popular items / Top tables ─────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <AdminSection
          title="Peak Hours Analysis"
          description="Average bookings per hour of operation."
          bodyClassName="px-4 py-4"
        >
          <div style={{ width: "100%", height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DEMO_PEAK_HOURS} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--admin-border-soft)" vertical={false} />
                <XAxis
                  dataKey="hour"
                  tick={{ fill: "var(--admin-text-muted)", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "var(--admin-text-muted)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={36}
                />
                <Tooltip content={<BarTooltip />} cursor={{ fill: "var(--admin-surface-2)" }} />
                <Bar
                  dataKey="bookings"
                  fill="var(--admin-accent)"
                  radius={[3, 3, 0, 0]}
                  name="bookings"
                  opacity={0.9}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AdminSection>

        <AdminSection
          title="Top Selling Dishes"
          description="Ranked by number of orders."
          bodyClassName="px-4 py-3 space-y-2.5"
        >
          {DEMO_POPULAR_ITEMS.map((item, i) => {
            const pct = Math.round((item.orders / topItemMax) * 100);
            return (
              <div key={item.name} className="flex items-center gap-3">
                <div className="h-7 w-7 flex-shrink-0 inline-flex items-center justify-center rounded-[4px] bg-[var(--admin-surface-2)] border border-[var(--admin-border-soft)] text-[11px] font-semibold text-[var(--admin-text-secondary)] tabular-nums">
                  #{i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[12px] font-medium text-[var(--admin-text)] truncate">
                      {item.name}
                    </span>
                    <span className="text-[11px] font-medium tabular-nums text-[var(--admin-accent)] flex-shrink-0">
                      {rupee(item.revenue)}
                    </span>
                  </div>
                  <div className="h-1.5 bg-[var(--admin-surface-2)] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[var(--admin-accent)]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-[var(--admin-text-muted)] tabular-nums mt-0.5">
                    {item.orders} orders
                  </p>
                </div>
              </div>
            );
          })}
        </AdminSection>

        <AdminSection
          title="Best Performing Tables"
          description="Tables ranked by total revenue."
          bodyClassName="px-4 py-3 space-y-2.5"
        >
          {TOP_TABLES.map((item, i) => {
            const pct = Math.round((item.bookings / topTableMax) * 100);
            return (
              <div key={item.table} className="flex items-center gap-3">
                <div className="h-7 w-7 flex-shrink-0 inline-flex items-center justify-center rounded-[4px] bg-[var(--admin-surface-2)] border border-[var(--admin-border-soft)] text-[11px] font-semibold text-[var(--admin-text-secondary)] tabular-nums">
                  #{i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[12px] font-medium text-[var(--admin-text)] tabular-nums">
                      {item.table}
                    </span>
                    <span className="text-[11px] font-medium tabular-nums text-[var(--admin-accent)] flex-shrink-0">
                      {rupee(item.revenue)}
                    </span>
                  </div>
                  <div className="h-1.5 bg-[var(--admin-surface-2)] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[var(--admin-accent)]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-[var(--admin-text-muted)] tabular-nums mt-0.5">
                    {item.bookings} bookings
                  </p>
                </div>
              </div>
            );
          })}
        </AdminSection>
      </div>

      {/* ─────── Reservation Status Summary ─────── */}
      <AdminSection
        title="Reservation Status Overview"
        description="Current distribution of all bookings by lifecycle status."
        bodyClassName="border-t border-[var(--admin-border-soft)]"
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[var(--admin-border-soft)]">
          {STATUS_SUMMARY.map((s) => {
            const pct = Math.round((s.count / statusTotal) * 100);
            return (
              <div key={s.label} className="bg-[var(--admin-surface)] px-4 py-4">
                <div className="flex items-center justify-between mb-2">
                  <StatusBadge tone={s.tone} dot={true}>
                    {s.label}
                  </StatusBadge>
                  <span className="text-[15px] font-semibold tabular-nums text-[var(--admin-text)]">
                    {s.count}
                  </span>
                </div>
                <div className="h-1.5 bg-[var(--admin-surface-2)] rounded-full overflow-hidden mb-1.5">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: "var(--admin-accent)",
                    }}
                  />
                </div>
                <p className="text-[10px] text-[var(--admin-text-muted)] tabular-nums">
                  {pct}% of total · {statusTotal} bookings
                </p>
              </div>
            );
          })}
        </div>
      </AdminSection>
    </div>
  );
}
