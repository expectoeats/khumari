"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  CalendarDays,
  UtensilsCrossed,
  ImageIcon,
  PartyPopper,
  MessageSquare,
  FileText,
  Users,
  Settings,
  BarChart3,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Store,
} from "lucide-react";
import { getSiteSettings } from "@/lib/admin-store";
import { cn } from "@/lib/utils";

type NavGroup = {
  label: string;
  items: NavItem[];
};

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
};

const NAV_GROUPS: NavGroup[] = [
  {
    label: "Operations",
    items: [
      { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/reservations", label: "Reservations", icon: CalendarDays },
      { href: "/admin/enquiries", label: "Enquiries", icon: MessageSquare },
      { href: "/admin/menu", label: "Menu", icon: UtensilsCrossed },
    ],
  },
  {
    label: "Content",
    items: [
      { href: "/admin/gallery", label: "Gallery", icon: ImageIcon },
      { href: "/admin/events", label: "Events", icon: PartyPopper },
      { href: "/admin/content", label: "Site Content", icon: FileText },
    ],
  },
  {
    label: "Insights",
    items: [
      { href: "/admin/reports", label: "Reports", icon: BarChart3 },
    ],
  },
  {
    label: "Administration",
    items: [
      { href: "/admin/users", label: "Staff", icon: Users },
      { href: "/admin/settings", label: "Settings", icon: Settings },
    ],
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [brandName, setBrandName] = useState("Khumari");
  const [brandLogo, setBrandLogo] = useState<string | null>(null);

  useEffect(() => {
    const s = getSiteSettings();
    if (s?.restaurantName) setBrandName(s.restaurantName);
    if (s?.logoUrl) setBrandLogo(s.logoUrl);
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      {/* Mobile toggle — top of main area */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed top-3 left-3 z-40 lg:hidden h-9 w-9 items-center justify-center rounded-[6px] bg-[var(--admin-surface)] border border-[var(--admin-border)] text-[var(--admin-text-secondary)] hover:text-[var(--admin-text)] flex"
        aria-label="Open menu"
      >
        <Menu size={17} strokeWidth={2} />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}

      {/* Sidebar panel */}
      <aside
        aria-label="Admin navigation"
        className={cn(
          "fixed top-0 left-0 z-50 lg:z-40 h-[100dvh] w-60 flex flex-col bg-[var(--admin-surface)] border-r border-[var(--admin-border)]",
          "transition-transform duration-200 ease-out lg:translate-x-0",
          collapsed && "lg:w-[68px]",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Brand header */}
        <div className="flex items-center h-14 px-3.5 border-b border-[var(--admin-border-soft)] shrink-0">
          <Link
            href="/admin/dashboard"
            onClick={closeMobile}
            className="flex items-center gap-2.5 min-w-0"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[var(--admin-accent)] text-[#0B0C0F] overflow-hidden">
              {brandLogo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={brandLogo} alt="" className="h-full w-full object-cover" />
              ) : (
                <Store size={15} strokeWidth={2.25} />
              )}
            </span>
            {!collapsed && (
              <div className="min-w-0">
                <div className="text-[12px] font-semibold text-[var(--admin-text)] truncate leading-none">
                  {brandName}
                </div>
                <div className="text-[10px] text-[var(--admin-text-muted)] mt-1 leading-none">
                  Operations
                </div>
              </div>
            )}
          </Link>
          {/* Mobile close */}
          <button
            onClick={closeMobile}
            className="ml-auto h-8 w-8 items-center justify-center rounded-[4px] text-[var(--admin-text-secondary)] hover:text-[var(--admin-text)] hover:bg-[var(--admin-surface-2)] lg:hidden flex"
            aria-label="Close menu"
          >
            <X size={16} strokeWidth={2} />
          </button>
          {/* Desktop collapse */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? "Expand" : "Collapse"}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="ml-auto hidden lg:flex h-7 w-7 items-center justify-center rounded-[4px] text-[var(--admin-text-muted)] hover:text-[var(--admin-text-secondary)] hover:bg-[var(--admin-surface-2)]"
          >
            {collapsed ? (
              <ChevronRight size={14} strokeWidth={2} />
            ) : (
              <ChevronLeft size={14} strokeWidth={2} />
            )}
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-2.5 px-2">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="mb-3 first:mt-0">
              {!collapsed && (
                <div className="px-2.5 pb-1.5 pt-1 text-[10px] font-medium uppercase tracking-wider text-[var(--admin-text-muted)]">
                  {group.label}
                </div>
              )}
              <div className="space-y-0.5">
                {group.items.map(({ href, label, icon: Icon }) => {
                  const active = isActive(href);
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={closeMobile}
                      title={collapsed ? label : undefined}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group flex items-center gap-2.5 h-8 px-2 rounded-[6px] text-[13px] font-medium relative",
                        active
                          ? "bg-[var(--admin-accent-soft)] text-[var(--admin-accent)] border border-[var(--admin-accent-border)]"
                          : "text-[var(--admin-text-secondary)] hover:text-[var(--admin-text)] hover:bg-[var(--admin-surface-2)] border border-transparent",
                        collapsed ? "justify-center px-0" : ""
                      )}
                    >
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-0.5 rounded-r-full bg-[var(--admin-accent)] -ml-[1px]"
                        />
                      )}
                      <Icon size={16} strokeWidth={2} className="shrink-0" />
                      {!collapsed && <span className="truncate">{label}</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Sign out */}
        <div className="border-t border-[var(--admin-border-soft)] p-2 shrink-0">
          <button
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            title={collapsed ? "Sign out" : undefined}
            className={cn(
              "w-full flex items-center gap-2.5 h-8 px-2 rounded-[6px] text-[13px] font-medium text-[var(--admin-text-secondary)] hover:text-[var(--admin-danger)] hover:bg-[var(--admin-danger-soft)] border border-transparent hover:border-[var(--admin-danger-border)]",
              collapsed ? "justify-center px-0" : ""
            )}
          >
            <LogOut size={16} strokeWidth={2} className="shrink-0" />
            {!collapsed && <span>Sign out</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
