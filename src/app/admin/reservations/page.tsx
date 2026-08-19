"use client";

import { useState, useMemo, useEffect } from "react";
import { Plus, Edit2, Trash2, X, Check, Search } from "lucide-react";
import { DEMO_RESERVATIONS, Reservation, ReservationStatus } from "@/lib/demo-data";
import { PageHeader } from "@/components/admin-ui/PageHeader";
import { DataTable, FilterTabs, AdminToolbar } from "@/components/admin-ui/Table";
import { ReservationStatusBadge } from "@/components/admin-ui/StatusBadge";
import AdminButton from "@/components/admin-ui/Button";
import { AdminInput, AdminSelect, AdminTextarea, AdminField } from "@/components/admin-ui/Input";
import { AdminDialog } from "@/components/admin-ui/Dialog";
import { EmptyState } from "@/components/admin-ui/EmptyState";

const STORAGE_KEY = "khumari_admin_reservations_v1";

const STATUSES: ReservationStatus[] = ["pending", "confirmed", "completed", "cancelled"];
const TABLES = ["T-1","T-2","T-3","T-4","T-5","T-6","T-7","T-8","T-9","T-10","T-11","T-12"];

type StatusFilter = "all" | ReservationStatus;

const EMPTY: Omit<Reservation, "id" | "createdAt"> = {
  name: "", phone: "", email: "", date: "", time: "", guests: 2, table: "T-1", status: "pending", notes: "",
};

export default function ReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>(DEMO_RESERVATIONS);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<StatusFilter>("all");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Reservation, "id" | "createdAt">>(EMPTY);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Load from storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length) setReservations(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  function commit(next: Reservation[]) {
    setReservations(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  const counts = useMemo(() => {
    const c: Record<StatusFilter, number> = {
      all: reservations.length,
      pending: 0, confirmed: 0, completed: 0, cancelled: 0,
    };
    reservations.forEach((r) => { c[r.status] += 1; });
    return c;
  }, [reservations]);

  const filtered = useMemo(
    () =>
      reservations.filter((r) => {
        const q = search.trim().toLowerCase();
        const matchSearch =
          q === "" ||
          r.name.toLowerCase().includes(q) ||
          r.phone.includes(q) ||
          r.email.toLowerCase().includes(q) ||
          r.date.includes(q);
        const matchStatus = filterStatus === "all" || r.status === filterStatus;
        return matchSearch && matchStatus;
      }),
    [reservations, search, filterStatus]
  );

  /* Actions */
  function openAdd() {
    setForm(EMPTY);
    setEditingId(null);
    setShowModal(true);
  }
  function openEdit(r: Reservation) {
    setForm({
      name: r.name, phone: r.phone, email: r.email, date: r.date, time: r.time,
      guests: r.guests, table: r.table, status: r.status, notes: r.notes ?? "",
    });
    setEditingId(r.id);
    setShowModal(true);
  }
  function handleSave() {
    if (!form.name.trim() || !form.date || !form.time) return;
    if (editingId) {
      commit(
        reservations.map((r) => (r.id === editingId ? { ...r, ...form } : r))
      );
    } else {
      const newR: Reservation = {
        id: `r${Date.now()}`,
        ...form,
        createdAt: new Date().toISOString().split("T")[0],
      };
      commit([newR, ...reservations]);
    }
    setShowModal(false);
  }
  function handleDelete() {
    if (!confirmDeleteId) return;
    commit(reservations.filter((r) => r.id !== confirmDeleteId));
    setConfirmDeleteId(null);
  }
  function updateStatus(id: string, status: ReservationStatus) {
    commit(
      reservations.map((r) => (r.id === id ? { ...r, status } : r))
    );
  }

  const editingReservation = editingId ? reservations.find((r) => r.id === editingId) : null;

  return (
    <div className="space-y-5">
      <PageHeader
        breadcrumbs={[{ label: "Admin" }, { label: "Reservations", href: "/admin/reservations" }]}
        title="Reservations"
        description="Manage walk-ins, phone bookings, and online reservations."
        actions={
          <AdminButton
            variant="primary"
            size="sm"
            onClick={openAdd}
            leftIcon={<Plus size={13} strokeWidth={2.25} />}
          >
            New reservation
          </AdminButton>
        }
      />

      {/* Toolbar */}
      <AdminToolbar>
        <div className="flex items-center gap-2 flex-wrap">
          <FilterTabs<StatusFilter>
            value={filterStatus}
            onChange={setFilterStatus}
            options={[
              { value: "all", label: `All (${counts.all})` },
              { value: "pending", label: `Pending (${counts.pending})` },
              { value: "confirmed", label: `Confirmed (${counts.confirmed})` },
              { value: "completed", label: `Completed (${counts.completed})` },
              { value: "cancelled", label: `Cancelled (${counts.cancelled})` },
            ]}
          />
        </div>
        <div className="relative w-full sm:w-64">
          <Search
            size={14}
            strokeWidth={2}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--admin-text-muted)] pointer-events-none"
          />
          <AdminInput
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search guest, phone, date…"
            className="pl-8"
          />
        </div>
      </AdminToolbar>

      {/* Table */}
      <div className="rounded-[8px] border border-[var(--admin-border-soft)] bg-[var(--admin-surface)] overflow-hidden">
        <DataTable<Reservation>
          rows={filtered}
          rowKey={(r) => r.id}
          emptyState={
            <EmptyState
              title="No reservations match"
              description={
                search || filterStatus !== "all"
                  ? "Try clearing filters or searching for something else."
                  : "There are no reservations yet. Create one to get started."
              }
              action={
                search || filterStatus !== "all" ? (
                  <AdminButton
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      setSearch("");
                      setFilterStatus("all");
                    }}
                  >
                    Clear filters
                  </AdminButton>
                ) : (
                  <AdminButton
                    size="sm"
                    variant="primary"
                    onClick={openAdd}
                    leftIcon={<Plus size={12} strokeWidth={2.25} />}
                  >
                    New reservation
                  </AdminButton>
                )
              }
            />

          }
          columns={[
            {
              key: "guest",
              header: "Guest",
              cell: (r) => (
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="h-8 w-8 shrink-0 rounded-[4px] bg-[var(--admin-surface-2)] border border-[var(--admin-border)] flex items-center justify-center text-[10.5px] font-semibold uppercase text-[var(--admin-text-secondary)]">
                    {initials(r.name)}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13px] font-medium text-[var(--admin-text)] truncate leading-tight">
                      {r.name}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5 text-[11px] text-[var(--admin-text-muted)] tabular-nums flex-wrap">
                      <span>{r.phone}</span>
                      {r.email && (
                        <>
                          <span className="h-1 w-1 rounded-full bg-[var(--admin-border)]" />
                          <span className="truncate max-w-[180px]">{r.email}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ),
            },
            {
              key: "date",
              header: "Date",
              width: "130px",
              cell: (r) => (
                <div>
                  <div className="text-[12.5px] text-[var(--admin-text)] tabular-nums font-medium">
                    {formatDateShort(r.date)}
                  </div>
                  <div className="text-[11px] text-[var(--admin-text-muted)] tabular-nums mt-0.5">
                    {formatTime(r.time)}
                  </div>
                </div>
              ),
            },
            {
              key: "party",
              header: "Party",
              width: "80px",
              align: "center",
              cell: (r) => (
                <span className="inline-flex items-center justify-center h-6 min-w-[36px] px-1.5 rounded-[4px] bg-[var(--admin-surface-2)] border border-[var(--admin-border-soft)] text-[11.5px] tabular-nums text-[var(--admin-text-secondary)] font-medium">
                  {r.guests}
                </span>
              ),
            },
            {
              key: "table",
              header: "Table",
              width: "80px",
              cell: (r) => (
                <span className="mono text-[12px] tabular-nums text-[var(--admin-text-secondary)] font-medium">
                  {r.table}
                </span>
              ),
            },
            {
              key: "status",
              header: "Status",
              width: "140px",
              cell: (r) => (
                <select
                  value={r.status}
                  onChange={(e) => updateStatus(r.id, e.target.value as ReservationStatus)}
                  aria-label="Change status"
                  className="h-7 px-2 rounded-[4px] text-[11.5px] font-medium border appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-[var(--admin-accent)] bg-transparent"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238F8A83' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 6px center",
                    backgroundSize: "12px 12px",
                    paddingRight: "22px",
                    ...statusSelectStyle(r.status),
                  }}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s} className="bg-[var(--admin-surface)] text-[var(--admin-text)]">
                      {capitalize(s)}
                    </option>
                  ))}
                </select>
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
              key: "actions",
              header: "",
              align: "right",
              width: "90px",
              cell: (r) => (
                <div className="flex items-center justify-end gap-1">
                  <button
                    onClick={() => openEdit(r)}
                    aria-label="Edit reservation"
                    className="h-7 w-7 rounded-[4px] text-[var(--admin-text-muted)] hover:text-[var(--admin-text)] hover:bg-[var(--admin-surface-2)] inline-flex items-center justify-center border border-transparent hover:border-[var(--admin-border)]"
                  >
                    <Edit2 size={13} strokeWidth={2} />
                  </button>
                  <button
                    onClick={() => setConfirmDeleteId(r.id)}
                    aria-label="Cancel reservation"
                    className="h-7 w-7 rounded-[4px] text-[var(--admin-danger)]/70 hover:text-[var(--admin-danger)] hover:bg-[var(--admin-danger-soft)] inline-flex items-center justify-center border border-transparent hover:border-[var(--admin-danger-border)]"
                  >
                    <Trash2 size={13} strokeWidth={2} />
                  </button>
                </div>
              ),
            },
          ]}
        />
      </div>

      {/* Create / Edit modal */}
      <AdminDialog
        open={showModal}
        onClose={() => setShowModal(false)}
        title={editingId ? "Edit reservation" : "New reservation"}
        description={editingId ? "Update booking details below." : "Enter guest and booking information."}
        size="md"
        footer={
          <>
            <AdminButton variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </AdminButton>
            <AdminButton
              variant="primary"
              onClick={handleSave}
              leftIcon={<Check size={13} strokeWidth={2.5} />}
            >
              {editingId ? "Save changes" : "Create reservation"}
            </AdminButton>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AdminField label="Guest name" htmlFor="r-name" required>
              <AdminInput
                id="r-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Full name"
              />
            </AdminField>
            <AdminField label="Phone" htmlFor="r-phone" required>
              <AdminInput
                id="r-phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98765 43210"
              />
            </AdminField>
          </div>

          <AdminField label="Email" htmlFor="r-email" helper="Optional — used for confirmations and replies.">
            <AdminInput
              id="r-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="guest@example.com"
            />
          </AdminField>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <AdminField label="Date" htmlFor="r-date" required>
              <AdminInput
                id="r-date"
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </AdminField>
            <AdminField label="Time" htmlFor="r-time" required>
              <AdminInput
                id="r-time"
                type="time"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
              />
            </AdminField>
            <AdminField label="Guests" htmlFor="r-guests">
              <AdminInput
                id="r-guests"
                type="number"
                min={1}
                max={20}
                value={String(form.guests)}
                onChange={(e) => setForm({ ...form, guests: Number(e.target.value) || 1 })}
              />
            </AdminField>
            <AdminField label="Table" htmlFor="r-table">
              <AdminSelect
                id="r-table"
                value={form.table}
                onChange={(e) => setForm({ ...form, table: e.target.value })}
              >
                {TABLES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </AdminSelect>
            </AdminField>
          </div>

          <AdminField label="Status" htmlFor="r-status">
            <AdminSelect
              id="r-status"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value as ReservationStatus })}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {capitalize(s)}
                </option>
              ))}
            </AdminSelect>
          </AdminField>

          <AdminField label="Notes" htmlFor="r-notes" helper="Special occasions, allergies, seating preferences.">
            <AdminTextarea
              id="r-notes"
              rows={2}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="e.g. Anniversary dinner, window seat preferred."
            />
          </AdminField>
        </div>
      </AdminDialog>

      {/* Confirm cancel */}
      <AdminDialog
        open={!!confirmDeleteId}
        onClose={() => setConfirmDeleteId(null)}
        title="Cancel this reservation?"
        description="This will mark the reservation as cancelled. The guest record is preserved in reports."
        size="sm"
        footer={
          <>
            <AdminButton variant="secondary" onClick={() => setConfirmDeleteId(null)}>
              Keep reservation
            </AdminButton>
            <AdminButton
              variant="danger"
              onClick={() => {
                if (confirmDeleteId) {
                  setReservations((prev) =>
                    prev.map((r) =>
                      r.id === confirmDeleteId ? { ...r, status: "cancelled" } : r
                    )
                  );
                }
                setConfirmDeleteId(null);
              }}
              leftIcon={<Trash2 size={13} strokeWidth={2} />}
            >
              Mark cancelled
            </AdminButton>
          </>
        }
      >
        <div className="h-0.5" />
      </AdminDialog>
    </div>
  );
}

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
    year: "numeric",
  });
}
function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function statusSelectStyle(s: ReservationStatus): React.CSSProperties {
  switch (s) {
    case "confirmed":
      return {
        color: "var(--admin-success)",
        backgroundColor: "var(--admin-success-soft)",
        borderColor: "var(--admin-success-border)",
      };
    case "pending":
      return {
        color: "var(--admin-warning)",
        backgroundColor: "var(--admin-warning-soft)",
        borderColor: "var(--admin-warning-border)",
      };
    case "completed":
      return {
        color: "var(--admin-info)",
        backgroundColor: "var(--admin-info-soft)",
        borderColor: "var(--admin-info-border)",
      };
    case "cancelled":
      return {
        color: "var(--admin-danger)",
        backgroundColor: "var(--admin-danger-soft)",
        borderColor: "var(--admin-danger-border)",
      };
  }
}
