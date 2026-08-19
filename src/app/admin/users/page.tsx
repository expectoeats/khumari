"use client";

import { useMemo, useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Check, Shield, UserRound, Lock, Eye, EyeOff } from "lucide-react";
import { DEMO_USERS, StaffUser, UserRole } from "@/lib/demo-data";
import { PageHeader } from "@/components/admin-ui/PageHeader";
import { AdminDialog } from "@/components/admin-ui/Dialog";
import AdminButton from "@/components/admin-ui/Button";
import { AdminField, AdminInput, AdminSelect } from "@/components/admin-ui/Input";
import { AdminToolbar, FilterTabs, DataTable, type Column } from "@/components/admin-ui/Table";
import { AdminSection, StatStrip, StatItem } from "@/components/admin-ui/Section";
import { ActiveBadge, RoleBadge, StatusBadge } from "@/components/admin-ui/StatusBadge";
import { EmptyState } from "@/components/admin-ui/EmptyState";
import { cn } from "@/lib/utils";

type UserFilter = "all" | UserRole | "active" | "inactive";

const FILTER_OPTIONS: { value: UserFilter; label: React.ReactNode }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
  { value: "admin", label: "Admin" },
  { value: "manager", label: "Manager" },
  { value: "receptionist", label: "Receptionist" },
];

const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  admin: [
    "Dashboard",
    "Reservations",
    "Menu",
    "Gallery",
    "Events",
    "Enquiries",
    "Content",
    "Users",
    "Settings",
    "Reports",
  ],
  manager: [
    "Dashboard",
    "Reservations",
    "Menu",
    "Gallery",
    "Events",
    "Enquiries",
    "Reports",
  ],
  receptionist: ["Dashboard", "Reservations", "Enquiries"],
};

const ALL_MODULES = [
  "Dashboard",
  "Reservations",
  "Menu",
  "Gallery",
  "Events",
  "Enquiries",
  "Content",
  "Users",
  "Settings",
  "Reports",
];

const EMPTY: Omit<StaffUser, "id" | "joinedAt"> = {
  name: "",
  email: "",
  role: "receptionist",
  active: true,
  lastLogin: undefined,
};

const STORAGE_KEY = "khumari_admin_staff_v1";

export default function UsersPage() {
  const [users, setUsers] = useState<StaffUser[]>(DEMO_USERS);
  const [activeFilter, setActiveFilter] = useState<UserFilter>("all");

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<StaffUser, "id" | "joinedAt">>(EMPTY);
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");

  const [confirmDelete, setConfirmDelete] = useState<StaffUser | null>(null);
  const [permissionsForRole, setPermissionsForRole] = useState<UserRole | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length) setUsers(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  function commit(next: StaffUser[]) {
    setUsers(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  const filtered = useMemo(() => {
    return users.filter((u) => {
      if (activeFilter === "all") return true;
      if (activeFilter === "active") return u.active;
      if (activeFilter === "inactive") return !u.active;
      return u.role === activeFilter;
    });
  }, [users, activeFilter]);

  const counts = useMemo(() => {
    const c: Record<string, number> = {
      all: users.length,
      active: 0,
      inactive: 0,
      admin: 0,
      manager: 0,
      receptionist: 0,
    };
    users.forEach((u) => {
      c[u.role] += 1;
      c[u.active ? "active" : "inactive"] += 1;
    });
    return c as Record<UserFilter, number>;
  }, [users]);

  function openAdd() {
    setForm(EMPTY);
    setPassword("");
    setEditingId(null);
    setFormError("");
    setFormOpen(true);
  }

  function openEdit(u: StaffUser) {
    setForm({
      name: u.name,
      email: u.email,
      role: u.role,
      active: u.active,
      lastLogin: u.lastLogin,
    });
    setPassword("");
    setEditingId(u.id);
    setFormError("");
    setFormOpen(true);
  }

  function handleSave() {
    if (!form.name.trim()) {
      setFormError("Full name is required");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setFormError("A valid email address is required");
      return;
    }
    if (!editingId && !password.trim()) {
      setFormError("Password is required for new staff");
      return;
    }
    if (editingId) {
      commit(
        users.map((u) =>
          u.id === editingId
            ? { ...u, ...form, name: form.name.trim(), email: form.email.trim().toLowerCase() }
            : u
        )
      );
    } else {
      const newUser: StaffUser = {
        id: `u${Date.now()}`,
        ...form,
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        joinedAt: new Date().toISOString().split("T")[0],
      };
      commit([...users, newUser]);
    }
    setFormOpen(false);
  }

  function handleDelete() {
    if (!confirmDelete) return;
    commit(users.filter((u) => u.id !== confirmDelete.id));
    setConfirmDelete(null);
  }

  function toggleActive(id: string) {
    commit(users.map((u) => (u.id === id ? { ...u, active: !u.active } : u)));
  }

  const columns: Column<StaffUser>[] = [
    {
      key: "member",
      header: "Staff Member",
      cell: (u) => (
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "h-8 w-8 flex-shrink-0 rounded-[4px] border inline-flex items-center justify-center text-[11px] font-semibold uppercase tracking-wide",
              u.active
                ? "bg-[var(--admin-accent-soft)] text-[var(--admin-accent)] border-[var(--admin-accent-border)]"
                : "bg-[var(--admin-surface-2)] text-[var(--admin-text-muted)] border-[var(--admin-border-soft)]"
            )}
            aria-hidden="true"
          >
            {u.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2) || "??"}
          </div>
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-[var(--admin-text)] truncate">{u.name}</p>
            <p className="text-[11px] text-[var(--admin-text-muted)] truncate">{u.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      header: "Role",
      cell: (u) => <RoleBadge role={u.role} />,
    },
    {
      key: "permissions",
      header: "Access",
      cell: (u) => (
        <button
          type="button"
          onClick={() => setPermissionsForRole(permissionsForRole === u.role ? null : u.role)}
          className="inline-flex items-center gap-1 h-6 px-2 border rounded-[4px] text-[11px] font-medium bg-[var(--admin-surface-2)] text-[var(--admin-text-secondary)] border-[var(--admin-border-soft)] hover:text-[var(--admin-text)] hover:bg-[var(--admin-surface)] transition-colors"
        >
          <Shield size={11} strokeWidth={2} />
          {ROLE_PERMISSIONS[u.role].length} modules
        </button>
      ),
    },
    {
      key: "joined",
      header: "Joined",
      cell: (u) => <span className="text-[12px] tabular-nums text-[var(--admin-text-secondary)]">{u.joinedAt}</span>,
    },
    {
      key: "lastLogin",
      header: "Last login",
      cell: (u) => (
        <span className="text-[12px] tabular-nums text-[var(--admin-text-secondary)]">
          {u.lastLogin ?? "—"}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (u) => <ActiveBadge active={u.active} />,
    },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      className: "whitespace-nowrap",
      cell: (u) => (
        <div className="flex items-center justify-end gap-1">
          <AdminButton
            size="icon"
            variant="ghost"
            aria-label={u.active ? "Deactivate account" : "Activate account"}
            onClick={() => toggleActive(u.id)}
          >
            {u.active ? <EyeOff size={14} strokeWidth={2} /> : <Eye size={14} strokeWidth={2} />}
          </AdminButton>
          <AdminButton
            size="icon"
            variant="ghost"
            aria-label="Edit staff"
            onClick={() => openEdit(u)}
          >
            <Edit2 size={14} strokeWidth={2} />
          </AdminButton>
          <AdminButton
            size="icon"
            variant="ghost"
            aria-label="Remove staff member"
            onClick={() => setConfirmDelete(u)}
            className="text-[var(--admin-danger)] hover:bg-[var(--admin-danger-soft)]"
          >
            <Trash2 size={14} strokeWidth={2} />
          </AdminButton>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        breadcrumbs={[{ label: "Admin", href: "/admin/dashboard" }, { label: "Administration" }, { label: "Users" }]}
        title="Staff & Users"
        description="Manage team members, account access and role-based permissions."
        actions={
          <AdminButton variant="primary" leftIcon={<Plus size={14} strokeWidth={2} />} onClick={openAdd}>
            Add Staff
          </AdminButton>
        }
      />

      <StatStrip>
        <StatItem label="Total" value={users.length} meta={`${counts.active} active`} />
        <StatItem label="Admin" value={counts.admin} />
        <StatItem label="Manager" value={counts.manager} />
        <StatItem label="Receptionist" value={counts.receptionist} />
      </StatStrip>

      <AdminToolbar>
        <FilterTabs<UserFilter>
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
        <DataTable<StaffUser>
          columns={columns}
          rows={filtered}
          rowKey={(r) => r.id}
          emptyState={
            <EmptyState
              icon={<UserRound size={18} strokeWidth={2} />}
              title="No staff members"
              description="Add a team member to grant access to the admin panel."
              action={
                <AdminButton size="sm" variant="primary" onClick={openAdd} leftIcon={<Plus size={13} strokeWidth={2} />}>
                  Add Staff
                </AdminButton>
              }
            />
          }
          className="border border-[var(--admin-border-soft)] rounded-[8px] overflow-hidden"
        />
      </AdminSection>

      {/* Permissions Detail Panel */}
      {permissionsForRole && (
        <AdminSection
          title={`${permissionsForRole.charAt(0).toUpperCase() + permissionsForRole.slice(1)} — Access Permissions`}
          description="Role capabilities are defined in application code. This view is informational."
          bodyClassName="px-5 py-4"
          actions={
            <AdminButton size="sm" variant="ghost" onClick={() => setPermissionsForRole(null)}>
              Close
            </AdminButton>
          }
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {ALL_MODULES.map((m) => {
              const has = ROLE_PERMISSIONS[permissionsForRole].includes(m);
              return (
                <div
                  key={m}
                  className={cn(
                    "px-3 py-2 rounded-[6px] border text-[12px] font-medium",
                    has
                      ? "bg-[var(--admin-success-soft)] text-[var(--admin-success)] border-[var(--admin-success-border)]"
                      : "bg-[var(--admin-surface-2)] text-[var(--admin-text-muted)] border-[var(--admin-border-soft)] line-through"
                  )}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {has ? <Check size={12} strokeWidth={2.5} /> : <Shield size={12} strokeWidth={2} />}
                    {m}
                  </span>
                </div>
              );
            })}
          </div>
        </AdminSection>
      )}

      {/* ─────── Add / Edit Form ─────── */}
      <AdminDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingId ? "Edit Staff Member" : "Add Staff Member"}
        size="md"
        footer={
          <div className="flex items-center justify-end gap-2">
            <AdminButton variant="ghost" onClick={() => setFormOpen(false)}>
              Cancel
            </AdminButton>
            <AdminButton variant="primary" onClick={handleSave}>
              {editingId ? "Save Changes" : "Create Account"}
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AdminField label="Full Name" required className="sm:col-span-2">
              <AdminInput
                value={form.name}
                onChange={(e) => {
                  setForm((f) => ({ ...f, name: e.target.value }));
                  setFormError("");
                }}
                placeholder="e.g. Divya Sharma"
              />
            </AdminField>
            <AdminField label="Email" required className="sm:col-span-2">
              <AdminInput
                type="email"
                value={form.email}
                onChange={(e) => {
                  setForm((f) => ({ ...f, email: e.target.value }));
                  setFormError("");
                }}
                placeholder="staff@khumari.com"
              />
            </AdminField>
            <AdminField
              label="Password"
              required={!editingId}
              helper={editingId ? "Leave blank to keep the existing password." : "Minimum 8 characters recommended."}
              className="sm:col-span-2"
            >
              <AdminInput
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setFormError("");
                }}
                placeholder="••••••••"
                leftIcon={<Lock size={13} strokeWidth={2} />}
              />
            </AdminField>
            <AdminField label="Role">
              <AdminSelect
                value={form.role}
                onChange={(e) => setForm((f) => ({ ...f, role: e.target.value as UserRole }))}
              >
                <option value="receptionist">Receptionist</option>
                <option value="manager">Manager</option>
                <option value="admin">Admin</option>
              </AdminSelect>
            </AdminField>
            <AdminField label="Account Status">
              <button
                type="button"
                onClick={() => setForm((f) => ({ ...f, active: !f.active }))}
                className={cn(
                  "h-9 w-full inline-flex items-center justify-center gap-2 border rounded-[6px] text-[13px] font-medium transition-colors",
                  form.active
                    ? "bg-[var(--admin-success-soft)] text-[var(--admin-success)] border-[var(--admin-success-border)]"
                    : "bg-[var(--admin-surface)] text-[var(--admin-text-secondary)] border-[var(--admin-border)] hover:text-[var(--admin-text)] hover:bg-[var(--admin-surface-2)]"
                )}
              >
                {form.active ? <Eye size={13} strokeWidth={2} /> : <EyeOff size={13} strokeWidth={2} />}
                {form.active ? "Account is active" : "Account is inactive"}
              </button>
            </AdminField>
          </div>
        </div>
      </AdminDialog>

      {/* ─────── Delete Confirmation ─────── */}
      <AdminDialog
        open={confirmDelete !== null}
        onClose={() => setConfirmDelete(null)}
        title="Remove staff member"
        description="This revokes access to the admin panel. Historical data associated with this account is preserved."
        size="sm"
        footer={
          <div className="flex items-center justify-end gap-2">
            <AdminButton variant="ghost" onClick={() => setConfirmDelete(null)}>
              Cancel
            </AdminButton>
            <AdminButton
              variant="danger"
              onClick={handleDelete}
              leftIcon={<Trash2 size={13} strokeWidth={2} />}
            >
              Remove
            </AdminButton>
          </div>
        }
      >
        {confirmDelete && (
          <div className="flex items-start gap-3 rounded-[6px] bg-[var(--admin-surface-2)] border border-[var(--admin-border-soft)] px-3 py-2.5">
            <div
              className="h-9 w-9 flex-shrink-0 rounded-[4px] border inline-flex items-center justify-center text-[12px] font-semibold uppercase tracking-wide bg-[var(--admin-surface)] text-[var(--admin-text-secondary)] border-[var(--admin-border-soft)]"
              aria-hidden="true"
            >
              {confirmDelete.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2) || "??"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium text-[var(--admin-text)] truncate">{confirmDelete.name}</p>
              <p className="text-[11px] text-[var(--admin-text-muted)] truncate">{confirmDelete.email}</p>
              <div className="mt-1.5 inline-flex items-center gap-2">
                <RoleBadge role={confirmDelete.role} />
                <ActiveBadge active={confirmDelete.active} />
              </div>
            </div>
          </div>
        )}
      </AdminDialog>
    </div>
  );
}
