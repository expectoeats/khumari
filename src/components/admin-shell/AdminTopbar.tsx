"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import {
  Search,
  User,
  ArrowUpRight,
  TrendingUp,
  Bell,
  Check,
  Calendar,
  MessageSquare,
  LogOut,
  Settings as SettingsIcon,
  Shield,
} from "lucide-react";
import AdminButton from "../admin-ui/Button";

const SEARCH_SHORTCUT: [string, string][] = [
  ["/admin/dashboard", "Dashboard"],
  ["/admin/reservations", "Reservations"],
  ["/admin/enquiries", "Enquiries"],
  ["/admin/menu", "Menu Items"],
  ["/admin/gallery", "Gallery"],
  ["/admin/events", "Events"],
  ["/admin/content", "Site Content"],
  ["/admin/reports", "Reports"],
  ["/admin/users", "Staff"],
  ["/admin/settings", "Settings"],
];

const INITIAL_NOTIFICATIONS = [
  {
    id: "n1",
    title: "New table reservation",
    desc: "Arjun Mehta booked for 4 guests (Tonight, 8:00 PM)",
    time: "10m ago",
    unread: true,
    icon: Calendar,
    href: "/admin/reservations",
  },
  {
    id: "n2",
    title: "New contact enquiry",
    desc: "Priya Sharma sent an enquiry regarding private party bookings",
    time: "45m ago",
    unread: true,
    icon: MessageSquare,
    href: "/admin/enquiries",
  },
  {
    id: "n3",
    title: "Weekly report summary",
    desc: "Weekend occupancy reached 94% across 142 covers",
    time: "2h ago",
    unread: false,
    icon: TrendingUp,
    href: "/admin/reports",
  },
];

export default function AdminTopbar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [dateLabel, setDateLabel] = useState<string>("");

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [profileOpen, setProfileOpen] = useState(false);

  const notificationsRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const today = new Date();
    setDateLabel(
      today.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      })
    );

    function handleClickOutside(event: MouseEvent) {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const unreadCount = notifications.filter((n) => n.unread).length;

  function markAllNotificationsRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  }

  const filtered = SEARCH_SHORTCUT.filter(([, l]) =>
    l.toLowerCase().includes(query.toLowerCase())
  );

  function onKeyDown(e: React.KeyboardEvent<HTMLElement>) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      setOpen(true);
    }
    if (e.key === "Escape") {
      setOpen(false);
      setNotificationsOpen(false);
      setProfileOpen(false);
    }
  }

  return (
    <>
      <header
        onKeyDown={onKeyDown}
        className="sticky top-0 z-30 h-14 shrink-0 bg-[var(--admin-bg)]/85 backdrop-blur border-b border-[var(--admin-border-soft)] pl-14 lg:pl-0"
      >
        <div className="h-full px-4 lg:px-6 flex items-center gap-4">
          {/* Search button */}
          <div className="flex-1 max-w-md">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="w-full h-9 flex items-center gap-2.5 px-3 rounded-[6px] bg-[var(--admin-surface)] border border-[var(--admin-border)] text-left group hover:border-[color-mix(in_srgb,var(--admin-border)_85%,var(--admin-text-muted))]"
            >
              <Search size={14} strokeWidth={2} className="text-[var(--admin-text-muted)] shrink-0" />
              <span className="text-[13px] text-[var(--admin-text-muted)] group-hover:text-[var(--admin-text-secondary)] truncate">
                Search or jump to…
              </span>
              <span className="ml-auto flex items-center gap-1 shrink-0">
                <kbd>⌘</kbd>
                <kbd>K</kbd>
              </span>
            </button>
          </div>

          {/* Right */}
          <div className="flex items-center gap-1.5 ml-auto">
            <span
              className="hidden md:inline text-[11px] text-[var(--admin-text-muted)] tabular-nums mr-1"
              suppressHydrationWarning
            >
              {dateLabel}
            </span>

            {/* View live site button */}
            <AdminButton
              variant="ghost"
              size="icon"
              aria-label="View live website"
              title="Open public website in new tab"
              leftIcon={<ArrowUpRight size={15} strokeWidth={2} />}
              href="/"
              target="_blank"
            />

            {/* Notifications Popover */}
            <div className="relative" ref={notificationsRef}>
              <button
                type="button"
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setProfileOpen(false);
                }}
                className="relative h-8 w-8 flex items-center justify-center rounded-[6px] text-[var(--admin-text-secondary)] hover:text-[var(--admin-text)] hover:bg-[var(--admin-surface-2)] transition-colors"
                aria-label="Notifications"
                title="Notifications"
              >
                <Bell size={15} strokeWidth={2} />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[var(--admin-warning)] ring-2 ring-[var(--admin-bg)]" />
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-[8px] border border-[var(--admin-border)] bg-[var(--admin-surface)] shadow-2xl z-50 overflow-hidden">
                  <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-[var(--admin-border-soft)]">
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] font-semibold text-[var(--admin-text)]">Notifications</span>
                      {unreadCount > 0 && (
                        <span className="px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-[var(--admin-warning-soft)] text-[var(--admin-warning)] border border-[var(--admin-warning-border)]">
                          {unreadCount} new
                        </span>
                      )}
                    </div>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllNotificationsRead}
                        className="text-[11px] text-[var(--admin-text-secondary)] hover:text-[var(--admin-accent)] transition-colors inline-flex items-center gap-1"
                      >
                        <Check size={12} strokeWidth={2} />
                        Mark all read
                      </button>
                    )}
                  </div>

                  <div className="divide-y divide-[var(--admin-border-soft)] max-h-80 overflow-y-auto">
                    {notifications.map((n) => {
                      const Icon = n.icon;
                      return (
                        <Link
                          key={n.id}
                          href={n.href}
                          onClick={() => {
                            setNotifications((prev) =>
                              prev.map((x) => (x.id === n.id ? { ...x, unread: false } : x))
                            );
                            setNotificationsOpen(false);
                          }}
                          className={`flex items-start gap-3 p-3 text-left hover:bg-[var(--admin-surface-2)] transition-colors ${
                            n.unread ? "bg-[var(--admin-surface-2)]/40" : ""
                          }`}
                        >
                          <div className="h-7 w-7 rounded-[4px] bg-[var(--admin-surface-2)] border border-[var(--admin-border)] flex items-center justify-center text-[var(--admin-accent)] shrink-0 mt-0.5">
                            <Icon size={13} strokeWidth={2} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <p className="text-[12px] font-medium text-[var(--admin-text)] truncate">{n.title}</p>
                              <span className="text-[10px] text-[var(--admin-text-muted)] shrink-0">{n.time}</span>
                            </div>
                            <p className="text-[11px] text-[var(--admin-text-secondary)] line-clamp-2 mt-0.5">
                              {n.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative pl-2 ml-1 border-l border-[var(--admin-border-soft)]" ref={profileRef}>
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  setNotificationsOpen(false);
                }}
                className="flex items-center gap-2 p-1 rounded-[6px] hover:bg-[var(--admin-surface-2)] transition-colors text-left"
                aria-label="User profile menu"
              >
                <div className="flex items-center justify-center h-8 w-8 rounded-[6px] bg-[var(--admin-surface-2)] border border-[var(--admin-border)] text-[var(--admin-text-secondary)]">
                  <User size={14} strokeWidth={2} />
                </div>
                <div className="hidden sm:block min-w-0">
                  <div className="text-[12px] font-medium text-[var(--admin-text)] leading-none truncate">
                    Admin
                  </div>
                  <div className="text-[10px] text-[var(--admin-text-muted)] mt-1 leading-none truncate">
                    admin@khumari.com
                  </div>
                </div>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-[8px] border border-[var(--admin-border)] bg-[var(--admin-surface)] shadow-2xl z-50 p-1.5 space-y-1">
                  <div className="px-2.5 py-2 border-b border-[var(--admin-border-soft)]">
                    <p className="text-[12px] font-semibold text-[var(--admin-text)]">Admin User</p>
                    <p className="text-[11px] text-[var(--admin-text-muted)] truncate">admin@khumari.com</p>
                    <div className="inline-flex items-center gap-1 text-[10px] text-[var(--admin-accent)] mt-1">
                      <Shield size={11} strokeWidth={2} />
                      Super Administrator
                    </div>
                  </div>

                  <Link
                    href="/admin/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-[4px] text-[12px] text-[var(--admin-text-secondary)] hover:text-[var(--admin-text)] hover:bg-[var(--admin-surface-2)] transition-colors"
                  >
                    <SettingsIcon size={14} strokeWidth={2} />
                    Settings
                  </Link>

                  <Link
                    href="/admin/users"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-[4px] text-[12px] text-[var(--admin-text-secondary)] hover:text-[var(--admin-text)] hover:bg-[var(--admin-surface-2)] transition-colors"
                  >
                    <User size={14} strokeWidth={2} />
                    Staff Accounts
                  </Link>

                  <div className="pt-1 border-t border-[var(--admin-border-soft)]">
                    <button
                      type="button"
                      onClick={() => signOut({ callbackUrl: "/admin/login" })}
                      className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-[4px] text-[12px] text-[var(--admin-danger)] hover:bg-[var(--admin-danger-soft)] transition-colors"
                    >
                      <LogOut size={14} strokeWidth={2} />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Search dialog */}
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center pt-[12vh] px-4"
          onClick={() => setOpen(false)}
        >
          <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-[8px] border border-[var(--admin-border)] bg-[var(--admin-surface)] overflow-hidden shadow-2xl"
          >
            <div className="flex items-center gap-2.5 px-3.5 h-11 border-b border-[var(--admin-border-soft)]">
              <Search size={15} strokeWidth={2} className="text-[var(--admin-text-muted)] shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages, features…"
                className="flex-1 h-full bg-transparent text-[13px] text-[var(--admin-text)] placeholder:text-[var(--admin-text-muted)] focus:outline-none"
              />
              <button
                onClick={() => setOpen(false)}
                className="h-6 px-1.5 text-[10px] text-[var(--admin-text-muted)] border border-[var(--admin-border)] rounded-[4px] hover:text-[var(--admin-text-secondary)]"
              >
                ESC
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-1.5">
              {filtered.length === 0 ? (
                <div className="px-3 py-8 text-center text-[12px] text-[var(--admin-text-muted)]">
                  No results
                </div>
              ) : (
                filtered.map(([href, label]) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 h-9 px-2.5 rounded-[6px] text-[13px] text-[var(--admin-text-secondary)] hover:bg-[var(--admin-surface-2)] hover:text-[var(--admin-text)]"
                  >
                    <span className="h-6 w-6 shrink-0 rounded-[4px] border border-[var(--admin-border)] bg-[var(--admin-surface-2)] flex items-center justify-center">
                      <ArrowUpRight size={12} strokeWidth={2} className="text-[var(--admin-text-muted)]" />
                    </span>
                    <span className="truncate">{label}</span>
                    <span className="ml-auto text-[10px] font-mono text-[var(--admin-text-muted)] truncate max-w-[140px]">
                      {href}
                    </span>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
