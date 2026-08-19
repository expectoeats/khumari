"use client";

import { useEffect, useState, useMemo } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  X,
  Check,
  Star,
  ToggleLeft,
  ToggleRight,
  Image as ImageIcon,
  Search,
} from "lucide-react";
import { DEMO_MENU_ITEMS, MenuItem, MenuCategory } from "@/lib/demo-data";
import { getMenuItems, saveMenuItems } from "@/lib/admin-store";
import { PageHeader } from "@/components/admin-ui/PageHeader";
import { DataTable, FilterTabs, AdminToolbar } from "@/components/admin-ui/Table";
import { AvailabilityBadge, StatusBadge } from "@/components/admin-ui/StatusBadge";
import AdminButton from "@/components/admin-ui/Button";
import { AdminInput, AdminSelect, AdminTextarea, AdminField } from "@/components/admin-ui/Input";
import { AdminDialog } from "@/components/admin-ui/Dialog";
import { EmptyState } from "@/components/admin-ui/EmptyState";

const CATEGORIES: MenuCategory[] = ["starters", "mains", "desserts", "drinks"];
const CATEGORY_LABELS: Record<MenuCategory, string> = {
  starters: "Starters",
  mains: "Mains",
  desserts: "Desserts",
  drinks: "Drinks",
};

type CatFilter = "all" | MenuCategory;

const EMPTY: Omit<MenuItem, "id" | "createdAt"> = {
  name: "", description: "", price: 0, category: "starters", available: true, featured: false, imageUrl: "",
};

export default function MenuPage() {
  const [items, setItems] = useState<MenuItem[]>(DEMO_MENU_ITEMS);
  const [activeCategory, setActiveCategory] = useState<CatFilter>("all");
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<MenuItem, "id" | "createdAt">>(EMPTY);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    const stored = getMenuItems();
    if (Array.isArray(stored) && stored.length) setItems(stored);
  }, []);

  const counts = useMemo(() => {
    const c: Record<CatFilter, number> = { all: items.length, starters: 0, mains: 0, desserts: 0, drinks: 0 };
    items.forEach((i) => { c[i.category] += 1; });
    return c;
  }, [items]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const byCat = activeCategory === "all" ? items : items.filter((i) => i.category === activeCategory);
    if (!q) return byCat;
    return byCat.filter(
      (i) =>
        i.name.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q)
    );
  }, [items, activeCategory, search]);

  /* Mutations — persist to localStorage */
  function commit(next: MenuItem[]) {
    setItems(next);
    saveMenuItems(next);
  }

  function openAdd() {
    setForm(EMPTY);
    setEditingId(null);
    setShowModal(true);
  }
  function openEdit(item: MenuItem) {
    setForm({
      name: item.name, description: item.description, price: item.price, category: item.category,
      available: item.available, featured: item.featured, imageUrl: item.imageUrl,
    });
    setEditingId(item.id);
    setShowModal(true);
  }
  function handleSave() {
    if (!form.name.trim() || form.price <= 0) return;
    let next: MenuItem[];
    if (editingId) {
      next = items.map((i) => (i.id === editingId ? { ...i, ...form } : i));
    } else {
      const ni: MenuItem = {
        id: `m${Date.now()}`,
        ...form,
        createdAt: new Date().toISOString().split("T")[0],
      };
      next = [ni, ...items];
    }
    commit(next);
    setShowModal(false);
  }
  function handleDelete() {
    if (!confirmDeleteId) return;
    commit(items.filter((i) => i.id !== confirmDeleteId));
    setConfirmDeleteId(null);
  }
  function toggleAvailable(id: string) {
    commit(items.map((i) => (i.id === id ? { ...i, available: !i.available } : i)));
  }
  function toggleFeatured(id: string) {
    commit(items.map((i) => (i.id === id ? { ...i, featured: !i.featured } : i)));
  }

  return (
    <div className="space-y-5">
      <PageHeader
        breadcrumbs={[{ label: "Admin" }, { label: "Menu", href: "/admin/menu" }]}
        title="Menu"
        description="Dish catalogue, pricing, and availability for the public site."
        actions={
          <AdminButton
            variant="primary"
            size="sm"
            onClick={openAdd}
            leftIcon={<Plus size={13} strokeWidth={2.25} />}
          >
            Add dish
          </AdminButton>
        }
      />

      <AdminToolbar>
        <FilterTabs<CatFilter>
          value={activeCategory}
          onChange={setActiveCategory}
          options={[
            { value: "all", label: `All (${counts.all})` },
            { value: "starters", label: `Starters (${counts.starters})` },
            { value: "mains", label: `Mains (${counts.mains})` },
            { value: "desserts", label: `Desserts (${counts.desserts})` },
            { value: "drinks", label: `Drinks (${counts.drinks})` },
          ]}
        />
        <div className="relative w-full sm:w-64">
          <Search
            size={14}
            strokeWidth={2}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--admin-text-muted)] pointer-events-none"
          />
          <AdminInput
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dishes…"
            className="pl-8"
          />
        </div>
      </AdminToolbar>

      {/* List — table layout for density, not card grid */}
      <div className="rounded-[8px] border border-[var(--admin-border-soft)] bg-[var(--admin-surface)] overflow-hidden">
        <DataTable<MenuItem>
          rows={filtered}
          rowKey={(r) => r.id}
          emptyState={
            <EmptyState
              title="No dishes found"
              description={
                search || activeCategory !== "all"
                  ? "Try clearing filters or searching for something else."
                  : "Your menu is empty. Add your first dish to build the catalogue."
              }
              action={
                search || activeCategory !== "all" ? (
                  <AdminButton
                    size="sm"
                    variant="secondary"
                    onClick={() => { setSearch(""); setActiveCategory("all"); }}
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
                    Add dish
                  </AdminButton>
                )
              }
            />

          }
          columns={[
            {
              key: "dish",
              header: "Dish",
              cell: (i) => (
                <div className="flex items-center gap-3 min-w-0">
                  {/* Thumbnail */}
                  <div className="h-10 w-10 shrink-0 rounded-[6px] bg-[var(--admin-surface-2)] border border-[var(--admin-border-soft)] overflow-hidden">
                    {i.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={i.imageUrl}
                        alt=""
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[var(--admin-text-muted)]">
                        <ImageIcon size={14} strokeWidth={1.75} />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[13px] font-medium text-[var(--admin-text)] truncate">
                        {i.name}
                      </span>
                      {i.featured && (
                        <span className="inline-flex items-center gap-1 h-5 px-1.5 rounded-[4px] bg-[var(--admin-warning-soft)] text-[var(--admin-warning)] border border-[var(--admin-warning-border)]">
                          <Star size={10} strokeWidth={2.25} fill="currentColor" />
                          <span className="text-[10px] font-medium uppercase tracking-wide">Featured</span>
                        </span>
                      )}
                    </div>
                    <p className="text-[11.5px] text-[var(--admin-text-muted)] line-clamp-1 mt-0.5">
                      {i.description || <span className="text-[var(--admin-text-muted)]">No description</span>}
                    </p>
                  </div>
                </div>
              ),
            },
            {
              key: "category",
              header: "Category",
              width: "110px",
              cell: (i) => (
                <StatusBadge tone="neutral" dot={false}>
                  {CATEGORY_LABELS[i.category]}
                </StatusBadge>
              ),
            },
            {
              key: "price",
              header: "Price",
              width: "110px",
              align: "right",
              cell: (i) => (
                <span className="text-[13px] font-semibold tabular-nums text-[var(--admin-accent)]">
                  ₹{i.price.toLocaleString("en-IN")}
                </span>
              ),
            },
            {
              key: "availability",
              header: "Availability",
              width: "140px",
              cell: (i) => (
                <div className="flex items-center gap-2">
                  <AvailabilityBadge available={i.available} />
                </div>
              ),
            },
            {
              key: "actions",
              header: "",
              align: "right",
              width: "150px",
              cell: (i) => (
                <div className="flex items-center justify-end gap-1">
                  <button
                    onClick={() => toggleFeatured(i.id)}
                    aria-label={i.featured ? "Remove featured" : "Mark featured"}
                    title={i.featured ? "Remove featured" : "Mark featured"}
                    className={`h-7 w-7 rounded-[4px] inline-flex items-center justify-center border ${
                      i.featured
                        ? "bg-[var(--admin-warning-soft)] text-[var(--admin-warning)] border-[var(--admin-warning-border)]"
                        : "text-[var(--admin-text-muted)] hover:text-[var(--admin-warning)] hover:bg-[var(--admin-surface-2)] border-transparent hover:border-[var(--admin-border)]"
                    }`}
                  >
                    <Star size={13} strokeWidth={2} fill={i.featured ? "currentColor" : "none"} />
                  </button>
                  <button
                    onClick={() => toggleAvailable(i.id)}
                    aria-label={i.available ? "Mark unavailable" : "Mark available"}
                    title={i.available ? "Mark unavailable" : "Mark available"}
                    className="h-7 w-7 rounded-[4px] text-[var(--admin-text-muted)] hover:text-[var(--admin-text-secondary)] hover:bg-[var(--admin-surface-2)] inline-flex items-center justify-center border border-transparent hover:border-[var(--admin-border)]"
                  >
                    {i.available ? (
                      <ToggleRight size={14} strokeWidth={2} className="text-[var(--admin-success)]" />
                    ) : (
                      <ToggleLeft size={14} strokeWidth={2} />
                    )}
                  </button>
                  <button
                    onClick={() => openEdit(i)}
                    aria-label="Edit dish"
                    className="h-7 w-7 rounded-[4px] text-[var(--admin-text-muted)] hover:text-[var(--admin-text)] hover:bg-[var(--admin-surface-2)] inline-flex items-center justify-center border border-transparent hover:border-[var(--admin-border)]"
                  >
                    <Edit2 size={13} strokeWidth={2} />
                  </button>
                  <button
                    onClick={() => setConfirmDeleteId(i.id)}
                    aria-label="Delete dish"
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

      {/* Create / Edit */}
      <AdminDialog
        open={showModal}
        onClose={() => setShowModal(false)}
        title={editingId ? "Edit dish" : "Add dish"}
        description={editingId ? "Update dish information below." : "Add a new item to the menu catalogue."}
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
              {editingId ? "Save changes" : "Add dish"}
            </AdminButton>
          </>
        }
      >
        <div className="space-y-4">
          {/* Image preview */}
          {form.imageUrl && (
            <div className="h-32 rounded-[6px] overflow-hidden border border-[var(--admin-border-soft)] bg-[var(--admin-surface-2)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={form.imageUrl} alt="" className="w-full h-full object-cover" />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <AdminField label="Dish name" htmlFor="mi-name" required>
                <AdminInput
                  id="mi-name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Butter Chicken"
                />
              </AdminField>
            </div>
            <AdminField label="Price (₹)" htmlFor="mi-price" required>
              <AdminInput
                id="mi-price"
                type="number"
                min={0}
                step={10}
                value={String(form.price)}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) || 0 })}
                placeholder="0"
              />
            </AdminField>
          </div>

          <AdminField label="Description" htmlFor="mi-desc" helper="Short, appetising description for the public menu.">
            <AdminTextarea
              id="mi-desc"
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Brief description of ingredients, flavours, or chef's note."
            />
          </AdminField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AdminField label="Category" htmlFor="mi-cat">
              <AdminSelect
                id="mi-cat"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as MenuCategory })}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {CATEGORY_LABELS[c]}
                  </option>
                ))}
              </AdminSelect>
            </AdminField>
            <AdminField label="Dish Photo" htmlFor="mi-img" helper="Upload file or enter URL.">
              <div className="space-y-2">
                <input
                  type="file"
                  id="dish-file-picker"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                      if (typeof reader.result === "string") {
                        setForm((f) => ({ ...f, imageUrl: reader.result as string }));
                      }
                    };
                    reader.readAsDataURL(file);
                  }}
                  className="hidden"
                />
                <div className="flex items-center gap-2">
                  <AdminInput
                    id="mi-img"
                    value={form.imageUrl}
                    onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                    placeholder="https://… or pick file"
                    className="flex-1"
                  />
                  <AdminButton
                    type="button"
                    size="sm"
                    variant="secondary"
                    onClick={() => document.getElementById("dish-file-picker")?.click()}
                  >
                    Browse
                  </AdminButton>
                </div>
              </div>
            </AdminField>
          </div>

          <div className="flex items-center gap-6 pt-1">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <span
                onClick={() => setForm({ ...form, available: !form.available })}
                className={
                  "h-8 w-8 rounded-[4px] border flex items-center justify-center " +
                  (form.available
                    ? "bg-[var(--admin-success-soft)] text-[var(--admin-success)] border-[var(--admin-success-border)]"
                    : "bg-[var(--admin-surface-2)] text-[var(--admin-text-muted)] border-[var(--admin-border)]")
                }
              >
                {form.available ? (
                  <ToggleRight size={16} strokeWidth={2} />
                ) : (
                  <ToggleLeft size={16} strokeWidth={2} />
                )}
              </span>
              <span className="text-[12.5px] text-[var(--admin-text)]">Available</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer select-none">
              <span
                onClick={() => setForm({ ...form, featured: !form.featured })}
                className={
                  "h-8 w-8 rounded-[4px] border flex items-center justify-center " +
                  (form.featured
                    ? "bg-[var(--admin-warning-soft)] text-[var(--admin-warning)] border-[var(--admin-warning-border)]"
                    : "bg-[var(--admin-surface-2)] text-[var(--admin-text-muted)] border-[var(--admin-border)]")
                }
              >
                <Star size={15} strokeWidth={2} fill={form.featured ? "currentColor" : "none"} />
              </span>
              <span className="text-[12.5px] text-[var(--admin-text)]">Featured / best seller</span>
            </label>
          </div>
        </div>
      </AdminDialog>

      {/* Confirm delete */}
      <AdminDialog
        open={!!confirmDeleteId}
        onClose={() => setConfirmDeleteId(null)}
        title="Delete this dish?"
        description="This will permanently remove the dish from the catalogue. Featured status and history will be lost."
        size="sm"
        footer={
          <>
            <AdminButton variant="secondary" onClick={() => setConfirmDeleteId(null)}>
              Keep dish
            </AdminButton>
            <AdminButton
              variant="danger"
              onClick={handleDelete}
              leftIcon={<Trash2 size={13} strokeWidth={2} />}
            >
              Delete dish
            </AdminButton>
          </>
        }
      >
        <div className="h-0.5" />
      </AdminDialog>
    </div>
  );
}
