"use client";

import { useMemo, useState, useEffect } from "react";
import { Search, Mail, MessageSquare, Check, Circle, ChevronRight, User, Phone, CalendarDays, FileText } from "lucide-react";
import { DEMO_ENQUIRIES, Enquiry, EnquiryStatus } from "@/lib/demo-data";
import { PageHeader } from "@/components/admin-ui/PageHeader";
import { AdminDialog } from "@/components/admin-ui/Dialog";
import AdminButton from "@/components/admin-ui/Button";
import { AdminSearchInput, AdminTextarea } from "@/components/admin-ui/Input";
import { FilterTabs, AdminToolbar } from "@/components/admin-ui/Table";
import { AdminSection, StatStrip, StatItem } from "@/components/admin-ui/Section";
import { EnquiryStatusBadge, StatusBadge } from "@/components/admin-ui/StatusBadge";
import { EmptyState } from "@/components/admin-ui/EmptyState";
import { cn } from "@/lib/utils";

type EnquiryFilter = "all" | EnquiryStatus;

const FILTER_OPTIONS: { value: EnquiryFilter; label: React.ReactNode }[] = [
  { value: "all", label: "All" },
  { value: "unread", label: "Unread" },
  { value: "read", label: "Read" },
  { value: "resolved", label: "Resolved" },
];

const STORAGE_KEY = "khumari_admin_enquiries_v1";

export default function EnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(DEMO_ENQUIRIES);
  const [activeFilter, setActiveFilter] = useState<EnquiryFilter>("all");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [noteInput, setNoteInput] = useState("");
  const [noteSavedAt, setNoteSavedAt] = useState<string | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length) setEnquiries(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  function commit(next: Enquiry[]) {
    setEnquiries(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  const selected = useMemo(() => enquiries.find((e) => e.id === selectedId) ?? null, [enquiries, selectedId]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enquiries.filter((e) => {
      const matchesStatus = activeFilter === "all" || e.status === activeFilter;
      if (!q) return matchesStatus;
      const haystack = [e.name, e.subject, e.message, e.email, e.phone ?? ""]
        .join(" ")
        .toLowerCase();
      return matchesStatus && haystack.includes(q);
    });
  }, [enquiries, activeFilter, search]);

  const counts = useMemo(() => {
    const c: Record<EnquiryFilter, number> = { all: enquiries.length, unread: 0, read: 0, resolved: 0 };
    enquiries.forEach((e) => (c[e.status] += 1));
    return c;
  }, [enquiries]);

  useEffect(() => {
    if (filtered.length > 0 && !filtered.some((e) => e.id === selectedId)) {
      setSelectedId(filtered[0].id);
    } else if (filtered.length === 0) {
      setSelectedId(null);
    }
  }, [filtered, selectedId]);

  function openEnquiry(e: Enquiry) {
    setSelectedId(e.id);
    setNoteInput(e.notes ?? "");
    setNoteSavedAt(null);
    if (e.status === "unread") {
      commit(enquiries.map((x) => (x.id === e.id ? { ...x, status: "read" } : x)));
    }
  }

  function setStatus(id: string, status: EnquiryStatus) {
    commit(enquiries.map((x) => (x.id === id ? { ...x, status } : x)));
  }

  function saveNote() {
    if (!selected) return;
    commit(enquiries.map((x) => (x.id === selected.id ? { ...x, notes: noteInput } : x)));
    setNoteSavedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
  }

  return (
    <div className="space-y-5 min-h-0 flex flex-col">
      <PageHeader
        breadcrumbs={[{ label: "Admin", href: "/admin/dashboard" }, { label: "Operations" }, { label: "Enquiries" }]}
        title="Enquiries"
        description="Customer messages submitted through the contact form. Mark them read, add internal notes and reply via email."
      />

      <StatStrip>
        <StatItem
          label="Unread"
          value={counts.unread}
          meta={
            counts.unread > 0 ? (
              <span className="text-[var(--admin-warning)]">Requires attention</span>
            ) : (
              <span className="text-[var(--admin-success)]">All reviewed</span>
            )
          }
        />
        <StatItem label="In review" value={counts.read} />
        <StatItem label="Resolved" value={counts.resolved} />
        <StatItem label="Total" value={counts.all} />
      </StatStrip>

      <AdminToolbar>
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <FilterTabs<EnquiryFilter>
            value={activeFilter}
            onChange={setActiveFilter}
            options={FILTER_OPTIONS.map((o) => {
              const isUnreadBadge = o.value === "unread" && counts.unread > 0;
              return {
                value: o.value,
                label: (
                  <span className="inline-flex items-center gap-1.5">
                    {o.label}
                    <span className="tabular-nums text-[10px] opacity-60">{counts[o.value]}</span>
                    {isUnreadBadge && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--admin-warning)] ml-0.5" />
                    )}
                  </span>
                ),
              };
            })}
          />
        </div>
        <AdminSearchInput
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, subject, message…"
          containerClassName="w-full sm:w-72"
        />
      </AdminToolbar>

      <AdminSection
        bordered={false}
        bodyClassName="p-0"
        className="min-h-[560px] flex-1 flex flex-col"
      >
        {filtered.length === 0 ? (
          <div className="border border-[var(--admin-border-soft)] rounded-[8px] flex-1 flex items-center justify-center p-10">
            <EmptyState
              icon={<MessageSquare size={18} strokeWidth={2} />}
              title="No enquiries found"
              description={search.trim() ? "Try a different search term or filter." : "When customers contact you through the website, their messages appear here."}
            />
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-px bg-[var(--admin-border-soft)] border border-[var(--admin-border-soft)] rounded-[8px] overflow-hidden flex-1 min-h-[560px]">
            {/* ─────── Left: list ─────── */}
            <div className="w-full lg:w-96 flex-shrink-0 bg-[var(--admin-surface)] flex flex-col max-h-[72vh] lg:max-h-none">
              <div className="px-3 py-2 border-b border-[var(--admin-border-soft)] flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-wider text-[var(--admin-text-muted)] font-medium">
                  {filtered.length} {filtered.length === 1 ? "enquiry" : "enquiries"}
                </span>
              </div>
              <div className="flex-1 overflow-y-auto divide-y divide-[var(--admin-border-soft)]">
                {filtered.map((e) => {
                  const isActive = e.id === selectedId;
                  const isUnread = e.status === "unread";
                  return (
                    <button
                      key={e.id}
                      type="button"
                      onClick={() => openEnquiry(e)}
                      className={cn(
                        "w-full text-left px-4 py-3 transition-colors focus:outline-none",
                        isActive
                          ? "bg-[var(--admin-accent-soft)]"
                          : "hover:bg-[var(--admin-surface-2)]"
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={cn(
                            "h-8 w-8 flex-shrink-0 rounded-[4px] border inline-flex items-center justify-center text-[11px] font-semibold uppercase tracking-wide",
                            isActive
                              ? "bg-[var(--admin-accent)] text-[#0B0C0F] border-[var(--admin-accent)]"
                              : "bg-[var(--admin-surface-2)] text-[var(--admin-text-secondary)] border-[var(--admin-border-soft)]"
                          )}
                          aria-hidden="true"
                        >
                          {e.name.slice(0, 2).trim() || "??"}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            {isUnread && (
                              <Circle size={8} fill="currentColor" strokeWidth={0} className="text-[var(--admin-warning)] flex-shrink-0" />
                            )}
                            <p
                              className={cn(
                                "text-[13px] truncate min-w-0",
                                isUnread
                                  ? "font-semibold text-[var(--admin-text)]"
                                  : "font-medium text-[var(--admin-text)]"
                              )}
                            >
                              {e.name}
                            </p>
                          </div>
                          <p
                            className={cn(
                              "text-[12px] truncate mt-0.5",
                              isUnread ? "text-[var(--admin-text)]" : "text-[var(--admin-text-secondary)]"
                            )}
                          >
                            {e.subject}
                          </p>
                          <div className="flex items-center justify-between mt-1.5 gap-2">
                            <p className="text-[11px] text-[var(--admin-text-muted)] truncate">
                              {e.message}
                            </p>
                            <span className="flex-shrink-0 text-[10px] tabular-nums text-[var(--admin-text-muted)]">
                              {e.createdAt}
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ─────── Right: detail ─────── */}
            <div className="flex-1 bg-[var(--admin-surface)] min-h-[480px] lg:min-h-0 flex flex-col">
              {selected ? (
                <>
                  <div className="px-5 py-4 border-b border-[var(--admin-border-soft)] flex flex-col sm:flex-row sm:items-start gap-4 sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap mb-1.5">
                        <h2 className="text-[14px] font-semibold text-[var(--admin-text)] truncate">
                          {selected.subject}
                        </h2>
                        <EnquiryStatusBadge status={selected.status} />
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[var(--admin-text-secondary)]">
                        <span className="inline-flex items-center gap-1.5">
                          <User size={12} strokeWidth={2} />
                          {selected.name}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Mail size={12} strokeWidth={2} />
                          <a
                            href={`mailto:${selected.email}`}
                            className="hover:text-[var(--admin-text)] transition-colors break-all"
                          >
                            {selected.email}
                          </a>
                        </span>
                        {selected.phone && (
                          <span className="inline-flex items-center gap-1.5">
                            <Phone size={12} strokeWidth={2} />
                            {selected.phone}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                          <CalendarDays size={12} strokeWidth={2} />
                          {selected.createdAt}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <AdminButton
                        size="sm"
                        variant="secondary"
                        leftIcon={<Mail size={12} strokeWidth={2} />}
                        href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject)}&body=${encodeURIComponent(`\n\n— Original message —\nFrom: ${selected.name} <${selected.email}>\nDate: ${selected.createdAt}\n\n${selected.message}`)}`}
                        target="_blank"
                      >
                        Reply by email
                      </AdminButton>
                      {selected.status === "unread" && (
                        <AdminButton
                          size="sm"
                          variant="ghost"
                          onClick={() => setStatus(selected.id, "read")}
                        >
                          Mark as read
                        </AdminButton>
                      )}
                      {selected.status !== "resolved" && (
                        <AdminButton
                          size="sm"
                          variant="primary"
                          leftIcon={<Check size={12} strokeWidth={2} />}
                          onClick={() => setStatus(selected.id, "resolved")}
                        >
                          Mark resolved
                        </AdminButton>
                      )}
                      {selected.status === "resolved" && (
                        <AdminButton
                          size="sm"
                          variant="ghost"
                          onClick={() => setStatus(selected.id, "read")}
                        >
                          Reopen
                        </AdminButton>
                      )}
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto p-5 space-y-5">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-[var(--admin-text-muted)] font-medium">
                        <MessageSquare size={12} strokeWidth={2} />
                        Customer Message
                      </div>
                      <div className="rounded-[6px] border border-[var(--admin-border-soft)] bg-[var(--admin-surface-2)] px-4 py-3">
                        <p className="text-[13px] text-[var(--admin-text)] whitespace-pre-wrap leading-relaxed">
                          {selected.message}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-[var(--admin-text-muted)] font-medium">
                          <FileText size={12} strokeWidth={2} />
                          Internal Notes
                        </div>
                        {noteSavedAt && (
                          <span className="text-[10px] tabular-nums text-[var(--admin-success)]">
                            Saved at {noteSavedAt}
                          </span>
                        )}
                      </div>
                      <AdminTextarea
                        value={noteInput}
                        onChange={(e) => {
                          setNoteInput(e.target.value);
                          setNoteSavedAt(null);
                        }}
                        rows={5}
                        placeholder="Add notes for follow-up, call log, or team context. Not visible to the customer."
                      />
                      <div className="flex items-center justify-end gap-2">
                        <AdminButton
                          size="sm"
                          variant="primary"
                          onClick={saveNote}
                          leftIcon={<Check size={12} strokeWidth={2} />}
                        >
                          Save notes
                        </AdminButton>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <EmptyState
                    icon={<ChevronRight size={18} strokeWidth={2} />}
                    title="Select an enquiry"
                    description="Choose a message from the list to read the full details and respond."
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </AdminSection>
    </div>
  );
}
