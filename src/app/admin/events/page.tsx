"use client";

import { useMemo, useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Calendar, Clock, Tag as TagIcon, Eye, EyeOff } from "lucide-react";
import { DEMO_EVENTS, Event, EventStatus } from "@/lib/demo-data";
import { PageHeader } from "@/components/admin-ui/PageHeader";
import { AdminDialog } from "@/components/admin-ui/Dialog";
import AdminButton from "@/components/admin-ui/Button";
import { AdminField, AdminInput, AdminSelect, AdminTextarea } from "@/components/admin-ui/Input";
import { FilterTabs, AdminToolbar } from "@/components/admin-ui/Table";
import { AdminSection, StatStrip, StatItem } from "@/components/admin-ui/Section";
import { EventStatusBadge } from "@/components/admin-ui/StatusBadge";
import { EmptyState } from "@/components/admin-ui/EmptyState";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "khumari_admin_events_v1";

type EventFilter = "all" | EventStatus;

const FILTER_OPTIONS: { value: EventFilter; label: React.ReactNode }[] = [
  { value: "all", label: "All" },
  { value: "published", label: "Published" },
  { value: "draft", label: "Draft" },
  { value: "disabled", label: "Disabled" },
];

const EMPTY_FORM: Omit<Event, "id" | "createdAt"> = {
  title: "",
  description: "",
  startDate: "",
  endDate: "",
  time: "",
  bannerUrl: "",
  status: "draft",
  offer: "",
};

function formatRange(start: string, end: string) {
  if (!start) return "—";
  if (!end || end === start) return start;
  return `${start} → ${end}`;
}

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>(DEMO_EVENTS);
  const [activeFilter, setActiveFilter] = useState<EventFilter>("all");

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Event, "id" | "createdAt">>(EMPTY_FORM);
  const [formError, setFormError] = useState("");

  const [confirmDelete, setConfirmDelete] = useState<Event | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length) setEvents(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  function commit(next: Event[]) {
    setEvents(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  const filtered = useMemo(
    () => (activeFilter === "all" ? events : events.filter((e) => e.status === activeFilter)),
    [events, activeFilter]
  );

  const counts = useMemo(() => {
    const c: Record<EventFilter, number> = { all: events.length, published: 0, draft: 0, disabled: 0 };
    events.forEach((e) => (c[e.status] += 1));
    return c;
  }, [events]);

  const upcomingCount = useMemo(() => {
    const today = new Date().toISOString().split("T")[0];
    return events.filter((e) => e.status === "published" && (e.endDate || e.startDate) >= today).length;
  }, [events]);

  function openAdd() {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setFormError("");
    setFormOpen(true);
  }

  function openEdit(e: Event) {
    setForm({
      title: e.title,
      description: e.description,
      startDate: e.startDate,
      endDate: e.endDate,
      time: e.time,
      bannerUrl: e.bannerUrl,
      status: e.status,
      offer: e.offer ?? "",
    });
    setEditingId(e.id);
    setFormError("");
    setFormOpen(true);
  }

  function handleSave() {
    if (!form.title.trim()) {
      setFormError("Title is required");
      return;
    }
    if (!form.startDate) {
      setFormError("Start date is required");
      return;
    }
    if (editingId) {
      commit(events.map((e) => (e.id === editingId ? { ...e, ...form, title: form.title.trim() } : e)));
    } else {
      commit([
        {
          id: `e${Date.now()}`,
          ...form,
          title: form.title.trim(),
          createdAt: new Date().toISOString().split("T")[0],
        },
        ...events,
      ]);
    }
    setFormOpen(false);
  }

  function togglePublish(id: string, current: EventStatus) {
    const next: EventStatus = current === "published" ? "disabled" : "published";
    commit(events.map((e) => (e.id === id ? { ...e, status: next } : e)));
  }

  function confirmDeleteAction() {
    if (!confirmDelete) return;
    commit(events.filter((e) => e.id !== confirmDelete.id));
    setConfirmDelete(null);
  }

  return (
    <div className="space-y-5">
      <PageHeader
        breadcrumbs={[{ label: "Admin", href: "/admin/dashboard" }, { label: "Operations" }, { label: "Events" }]}
        title="Events & Offers"
        description="Schedule upcoming events, seasonal menus and promotional offers. Published items appear on the homepage and bookings page."
        actions={
          <AdminButton variant="primary" leftIcon={<Plus size={14} strokeWidth={2} />} onClick={openAdd}>
            Add Event
          </AdminButton>
        }
      />

      <StatStrip>
        <StatItem label="Total Events" value={events.length} meta={`${upcomingCount} upcoming published`} />
        <StatItem label="Published" value={counts.published} />
        <StatItem label="Draft" value={counts.draft} />
        <StatItem label="Disabled" value={counts.disabled} />
      </StatStrip>

      <AdminToolbar>
        <FilterTabs<EventFilter>
          value={activeFilter}
          onChange={setActiveFilter}
          options={FILTER_OPTIONS.map((o) => ({
            value: o.value,
            label: (
              <span className="inline-flex items-center gap-1.5">
                {o.label}
                <span className="tabular-nums text-[10px] opacity-60">{counts[o.value]}</span>
              </span>
            ),
          }))}
        />
      </AdminToolbar>

      <AdminSection bordered={false} bodyClassName="p-0">
        {filtered.length === 0 ? (
          <div className="py-16">
            <EmptyState
              icon={<Calendar size={18} strokeWidth={2} />}
              title="No events match this filter"
              description="Create an event to promote a special occasion, festival menu or limited-time offer."
              action={
                <AdminButton size="sm" variant="primary" onClick={openAdd} leftIcon={<Plus size={13} strokeWidth={2} />}>
                  Add Event
                </AdminButton>
              }
            />
          </div>
        ) : (
          <div className="border border-[var(--admin-border-soft)] rounded-[8px] overflow-hidden divide-y divide-[var(--admin-border-soft)]">
            {filtered.map((event) => (
              <div
                key={event.id}
                className="flex flex-col sm:flex-row bg-[var(--admin-surface)] hover:bg-[var(--admin-surface-2)]/40 transition-colors"
              >
                <div className="relative w-full sm:w-56 h-40 sm:h-auto flex-shrink-0 bg-[var(--admin-surface-2)] border-b sm:border-b-0 sm:border-r border-[var(--admin-border-soft)]">
                  {event.bannerUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={event.bannerUrl} alt={event.title} className="w-full h-full object-cover" loading="lazy" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[var(--admin-text-muted)]">
                      <Calendar size={28} strokeWidth={1.75} />
                    </div>
                  )}
                  <div className="absolute top-2 left-2">
                    <EventStatusBadge status={event.status} />
                  </div>
                </div>

                <div className="flex-1 min-w-0 p-4 sm:p-5 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-[14px] font-semibold text-[var(--admin-text)] leading-tight">
                          {event.title}
                        </h3>
                        {event.offer && (
                          <span className="inline-flex items-center gap-1 h-6 px-2 border rounded-[4px] text-[11px] font-medium bg-[var(--admin-accent-soft)] text-[var(--admin-accent)] border-[var(--admin-accent-border)]">
                            <TagIcon size={11} strokeWidth={2} />
                            <span className="truncate max-w-[240px]">{event.offer}</span>
                          </span>
                        )}
                      </div>
                      <p className="text-[12px] text-[var(--admin-text-secondary)] line-clamp-2 mt-1 leading-relaxed">
                        {event.description || "No description provided."}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-[var(--admin-text-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={12} strokeWidth={2} />
                      <span className="tabular-nums">{formatRange(event.startDate, event.endDate)}</span>
                    </span>
                    {event.time && (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={12} strokeWidth={2} />
                        <span className="tabular-nums">{event.time}</span>
                      </span>
                    )}
                    <span className="tabular-nums">Created {event.createdAt}</span>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="h-0 flex-1" />
                    <div className="flex items-center gap-1.5">
                      <AdminButton
                        size="sm"
                        variant={event.status === "published" ? "danger" : "secondary"}
                        onClick={() => togglePublish(event.id, event.status)}
                        leftIcon={
                          event.status === "published" ? (
                            <EyeOff size={12} strokeWidth={2} />
                          ) : (
                            <Eye size={12} strokeWidth={2} />
                          )
                        }
                      >
                        {event.status === "published" ? "Disable" : "Publish"}
                      </AdminButton>
                      <AdminButton
                        size="icon"
                        variant="ghost"
                        aria-label="Edit event"
                        onClick={() => openEdit(event)}
                      >
                        <Edit2 size={14} strokeWidth={2} />
                      </AdminButton>
                      <AdminButton
                        size="icon"
                        variant="ghost"
                        aria-label="Delete event"
                        onClick={() => setConfirmDelete(event)}
                        className="text-[var(--admin-danger)] hover:bg-[var(--admin-danger-soft)]"
                      >
                        <Trash2 size={14} strokeWidth={2} />
                      </AdminButton>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </AdminSection>

      {/* ─────── Add / Edit Form ─────── */}
      <AdminDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingId ? "Edit Event" : "Add New Event"}
        size="lg"
        footer={
          <div className="flex items-center justify-end gap-2">
            <AdminButton variant="ghost" onClick={() => setFormOpen(false)}>
              Cancel
            </AdminButton>
            <AdminButton variant="primary" onClick={handleSave}>
              {editingId ? "Save Changes" : "Create Event"}
            </AdminButton>
          </div>
        }
      >
        <div className="space-y-4">
          {formError && (
            <div className="rounded-[6px] bg-[var(--admin-danger-soft)] border border-[var(--admin-danger-border)] px-3 py-2 text-[12px] text-[var(--admin-danger)]">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <AdminField label="Title" required className="sm:col-span-2">
              <AdminInput
                value={form.title}
                onChange={(e) => {
                  setForm((f) => ({ ...f, title: e.target.value }));
                  setFormError("");
                }}
                placeholder="e.g. Eid Special Feast"
              />
            </AdminField>
            <AdminField label="Status">
              <AdminSelect
                value={form.status}
                onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as EventStatus }))}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="disabled">Disabled</option>
              </AdminSelect>
            </AdminField>
          </div>

          <AdminField label="Description">
            <AdminTextarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={3}
              placeholder="What is the event about, who is it for, any restrictions, etc."
            />
          </AdminField>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <AdminField label="Start Date" required>
              <AdminInput
                type="date"
                value={form.startDate}
                onChange={(e) => {
                  setForm((f) => ({ ...f, startDate: e.target.value }));
                  setFormError("");
                }}
              />
            </AdminField>
            <AdminField label="End Date" helper="Same as start if single-day.">
              <AdminInput
                type="date"
                value={form.endDate}
                onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))}
              />
            </AdminField>
            <AdminField label="Time">
              <AdminInput
                type="time"
                value={form.time}
                onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
              />
            </AdminField>
          </div>

          <AdminField label="Banner Image" helper="Upload image file or enter URL.">
            <div className="space-y-2">
              <input
                type="file"
                id="event-banner-picker"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = () => {
                    if (typeof reader.result === "string") {
                      setForm((f) => ({ ...f, bannerUrl: reader.result as string }));
                    }
                  };
                  reader.readAsDataURL(file);
                }}
                className="hidden"
              />
              <div className="flex items-center gap-2">
                <AdminInput
                  value={form.bannerUrl}
                  onChange={(e) => setForm((f) => ({ ...f, bannerUrl: e.target.value }))}
                  placeholder="https://… or choose local file"
                  className="flex-1"
                />
                <AdminButton
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={() => document.getElementById("event-banner-picker")?.click()}
                >
                  Browse
                </AdminButton>
              </div>
            </div>
          </AdminField>

          {form.bannerUrl.trim() && (
            <div className="relative h-28 rounded-[6px] overflow-hidden bg-[var(--admin-surface-2)] border border-[var(--admin-border-soft)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={form.bannerUrl}
                alt="Banner preview"
                className="w-full h-full object-cover"
                onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
              />
            </div>
          )}

          <AdminField label="Special Offer" helper="Short promotional tagline. Shown inline on event cards.">
            <AdminInput
              value={form.offer ?? ""}
              onChange={(e) => setForm((f) => ({ ...f, offer: e.target.value }))}
              placeholder="e.g. 10% off for bookings of 6+"
            />
          </AdminField>
        </div>
      </AdminDialog>

      {/* ─────── Delete Confirmation ─────── */}
      <AdminDialog
        open={confirmDelete !== null}
        onClose={() => setConfirmDelete(null)}
        title="Delete event"
        description="This removes the event from the website and all listings. This action cannot be undone."
        size="sm"
        footer={
          <div className="flex items-center justify-end gap-2">
            <AdminButton variant="ghost" onClick={() => setConfirmDelete(null)}>
              Cancel
            </AdminButton>
            <AdminButton variant="danger" onClick={confirmDeleteAction} leftIcon={<Trash2 size={13} strokeWidth={2} />}>
              Delete
            </AdminButton>
          </div>
        }
      >
        {confirmDelete && (
          <div className="rounded-[6px] bg-[var(--admin-surface-2)] border border-[var(--admin-border-soft)] px-3 py-2.5 space-y-1">
            <p className="text-[13px] font-medium text-[var(--admin-text)]">{confirmDelete.title}</p>
            <p className="text-[11px] text-[var(--admin-text-secondary)] tabular-nums">
              {formatRange(confirmDelete.startDate, confirmDelete.endDate)}
              {confirmDelete.time ? ` · ${confirmDelete.time}` : ""}
            </p>
          </div>
        )}
      </AdminDialog>
    </div>
  );
}
