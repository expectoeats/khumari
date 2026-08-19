"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import { Upload, Trash2, Star, Plus, Image as ImageIcon, LayoutGrid, Check, FileUp, X } from "lucide-react";
import { DEMO_GALLERY, GalleryImage, GalleryCategory } from "@/lib/demo-data";
import { PageHeader } from "@/components/admin-ui/PageHeader";
import { AdminDialog } from "@/components/admin-ui/Dialog";
import AdminButton from "@/components/admin-ui/Button";
import { AdminField, AdminInput, AdminSelect, AdminTextarea } from "@/components/admin-ui/Input";
import { FilterTabs, AdminToolbar } from "@/components/admin-ui/Table";
import { AdminSection, StatStrip, StatItem } from "@/components/admin-ui/Section";
import { EmptyState } from "@/components/admin-ui/EmptyState";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "khumari_admin_gallery_v1";

const CATEGORIES: GalleryCategory[] = ["food", "ambience", "events", "team"];
const CATEGORY_LABELS: Record<GalleryCategory, string> = {
  food: "Food",
  ambience: "Ambience",
  events: "Events",
  team: "Team",
};

type GalleryFilter = "all" | GalleryCategory;

const FILTER_OPTIONS: { value: GalleryFilter; label: React.ReactNode }[] = [
  { value: "all", label: "All" },
  { value: "food", label: "Food" },
  { value: "ambience", label: "Ambience" },
  { value: "events", label: "Events" },
  { value: "team", label: "Team" },
];

const EMPTY_UPLOAD = {
  url: "",
  caption: "",
  category: "food" as GalleryCategory,
  featured: false,
};

export default function GalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>(DEMO_GALLERY);
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>("all");
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");

  const [uploadOpen, setUploadOpen] = useState(false);
  const [upload, setUpload] = useState(EMPTY_UPLOAD);
  const [uploadError, setUploadError] = useState("");

  const [editOpen, setEditOpen] = useState(false);
  const [editing, setEditing] = useState<GalleryImage | null>(null);
  const [editCaption, setEditCaption] = useState("");
  const [editCategory, setEditCategory] = useState<GalleryCategory>("food");
  const [editUrl, setEditUrl] = useState("");

  const [confirmDelete, setConfirmDelete] = useState<GalleryImage | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const editFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length) {
          setImages(parsed);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  function persist(next: GalleryImage[]) {
    setImages(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  const filtered = useMemo(
    () => (activeFilter === "all" ? images : images.filter((i) => i.category === activeFilter)),
    [images, activeFilter]
  );

  const counts = useMemo(() => {
    const c: Record<GalleryFilter, number> = { all: images.length, food: 0, ambience: 0, events: 0, team: 0 };
    images.forEach((i) => (c[i.category] += 1));
    return c;
  }, [images]);

  const featuredCount = images.filter((i) => i.featured).length;

  function toggleFeatured(id: string) {
    persist(images.map((i) => (i.id === id ? { ...i, featured: !i.featured } : i)));
  }

  function openUpload() {
    setUpload(EMPTY_UPLOAD);
    setUploadError("");
    setUploadOpen(true);
  }

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Image size exceeds 5MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUpload((u) => ({
          ...u,
          url: reader.result as string,
          caption: u.caption || file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "),
        }));
        setUploadError("");
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function handleEditFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setEditUrl(reader.result as string);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function handleUpload() {
    if (!upload.url.trim()) {
      setUploadError("Please choose a file or enter an image URL");
      return;
    }
    if (!upload.caption.trim()) {
      setUploadError("Please enter a caption");
      return;
    }
    const newImage: GalleryImage = {
      id: `g${Date.now()}`,
      url: upload.url.trim(),
      caption: upload.caption.trim(),
      category: upload.category,
      featured: upload.featured,
      uploadedAt: new Date().toISOString().split("T")[0],
    };
    persist([newImage, ...images]);
    setUploadOpen(false);
    setUpload(EMPTY_UPLOAD);
  }

  function openEdit(img: GalleryImage) {
    setEditing(img);
    setEditCaption(img.caption);
    setEditCategory(img.category);
    setEditUrl(img.url);
    setEditOpen(true);
  }

  function saveEdit() {
    if (!editing) return;
    persist(
      images.map((i) =>
        i.id === editing.id
          ? { ...i, caption: editCaption.trim(), category: editCategory, url: editUrl || i.url }
          : i
      )
    );
    setEditOpen(false);
    setEditing(null);
  }

  function confirmDeleteAction() {
    if (!confirmDelete) return;
    persist(images.filter((i) => i.id !== confirmDelete.id));
    setConfirmDelete(null);
  }

  const gridCols = density === "comfortable" ? "grid-cols-2 md:grid-cols-3 xl:grid-cols-4" : "grid-cols-3 md:grid-cols-4 xl:grid-cols-6";
  const thumbH = density === "comfortable" ? "h-40" : "h-24";

  return (
    <div className="space-y-5">
      <PageHeader
        breadcrumbs={[{ label: "Admin", href: "/admin/dashboard" }, { label: "Content" }, { label: "Gallery" }]}
        title="Gallery"
        description="Manage the restaurant's public imagery. Featured images appear on the homepage carousel."
        actions={
          <AdminButton variant="primary" leftIcon={<Upload size={14} strokeWidth={2} />} onClick={openUpload}>
            Upload Image
          </AdminButton>
        }
      />

      <StatStrip>
        <StatItem label="Total Images" value={images.length} meta={`${featuredCount} featured`} />
        <StatItem label="Food" value={counts.food} />
        <StatItem label="Ambience" value={counts.ambience} />
        <StatItem label="Events & Team" value={counts.events + counts.team} />
      </StatStrip>

      <AdminToolbar>
        <div className="flex flex-wrap items-center gap-2">
          <FilterTabs<GalleryFilter>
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
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex p-0.5 gap-0.5 bg-[var(--admin-surface)] border border-[var(--admin-border)] rounded-[6px]">
            <button
              onClick={() => setDensity("comfortable")}
              aria-pressed={density === "comfortable"}
              className={cn(
                "h-7 w-8 inline-flex items-center justify-center rounded-[4px] transition-colors",
                density === "comfortable"
                  ? "bg-[var(--admin-accent-soft)] text-[var(--admin-accent)] border border-[var(--admin-accent-border)]"
                  : "text-[var(--admin-text-secondary)] hover:text-[var(--admin-text)] hover:bg-[var(--admin-surface-2)] border border-transparent"
              )}
              title="Comfortable grid"
            >
              <LayoutGrid size={14} strokeWidth={2} />
            </button>
            <button
              onClick={() => setDensity("compact")}
              aria-pressed={density === "compact"}
              className={cn(
                "h-7 w-8 inline-flex items-center justify-center rounded-[4px] transition-colors",
                density === "compact"
                  ? "bg-[var(--admin-accent-soft)] text-[var(--admin-accent)] border border-[var(--admin-accent-border)]"
                  : "text-[var(--admin-text-secondary)] hover:text-[var(--admin-text)] hover:bg-[var(--admin-surface-2)] border border-transparent"
              )}
              title="Compact grid"
            >
              <LayoutGrid size={14} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </AdminToolbar>

      <AdminSection bordered={false} bodyClassName="p-0">
        {filtered.length === 0 ? (
          <div className="py-16">
            <EmptyState
              icon={<ImageIcon size={18} strokeWidth={2} />}
              title="No images in this category"
              description="Upload an image or switch to another category."
              action={
                <AdminButton size="sm" variant="primary" onClick={openUpload} leftIcon={<Plus size={13} strokeWidth={2} />}>
                  Upload Image
                </AdminButton>
              }
            />
          </div>
        ) : (
          <div className={cn("grid gap-px bg-[var(--admin-border-soft)] border border-[var(--admin-border-soft)] rounded-[8px] overflow-hidden", gridCols)}>
            {filtered.map((img) => (
              <div
                key={img.id}
                className="group relative bg-[var(--admin-surface)] hover:bg-[var(--admin-surface-2)] transition-colors"
              >
                <div className={cn("relative w-full overflow-hidden bg-[var(--admin-surface-2)]", thumbH)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.url}
                    alt={img.caption}
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                  <div className="absolute top-2 left-2 flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 rounded-[4px] text-[10px] font-medium uppercase tracking-wider bg-black/70 text-white backdrop-blur">
                      {CATEGORY_LABELS[img.category]}
                    </span>
                    {img.featured && (
                      <span className="h-5 w-5 rounded-[4px] bg-[var(--admin-accent)] text-[#0B0C0F] inline-flex items-center justify-center">
                        <Star size={11} strokeWidth={2.5} className="fill-current" />
                      </span>
                    )}
                  </div>

                  {/* Actions overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleFeatured(img.id)}
                      title={img.featured ? "Unmark featured" : "Mark as featured"}
                      className={cn(
                        "h-8 w-8 rounded-[4px] inline-flex items-center justify-center text-white transition-colors",
                        img.featured ? "bg-[var(--admin-accent)] text-[#0B0C0F]" : "bg-black/60 hover:bg-black/80"
                      )}
                    >
                      <Star size={14} strokeWidth={2} className={cn(img.featured && "fill-current")} />
                    </button>
                    <button
                      type="button"
                      onClick={() => openEdit(img)}
                      title="Edit details"
                      className="h-8 w-8 rounded-[4px] inline-flex items-center justify-center bg-black/60 hover:bg-black/80 text-white transition-colors"
                    >
                      <ImageIcon size={14} strokeWidth={2} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(img)}
                      title="Delete image"
                      className="h-8 w-8 rounded-[4px] inline-flex items-center justify-center bg-black/60 hover:bg-[var(--admin-danger)] text-white transition-colors"
                    >
                      <Trash2 size={14} strokeWidth={2} />
                    </button>
                  </div>
                </div>
                {density === "comfortable" && (
                  <div className="p-2.5">
                    <p className="text-[12px] font-medium text-[var(--admin-text)] truncate">{img.caption}</p>
                    <p className="text-[10px] text-[var(--admin-text-muted)] mt-0.5 tabular-nums">
                      Uploaded {img.uploadedAt}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </AdminSection>

      {/* ─────── Upload Dialog ─────── */}
      <AdminDialog
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        title="Upload Image"
        description="Choose an image file from your computer or provide a direct image link."
        size="lg"
        footer={
          <div className="flex items-center justify-end gap-2">
            <AdminButton variant="ghost" onClick={() => setUploadOpen(false)}>
              Cancel
            </AdminButton>
            <AdminButton variant="primary" onClick={handleUpload} leftIcon={<Plus size={13} strokeWidth={2} />}>
              Add Image
            </AdminButton>
          </div>
        }
      >
        <div className="space-y-4">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelect}
            accept="image/*"
            className="hidden"
          />

          {upload.url.trim() ? (
            <div className="relative h-44 rounded-[6px] overflow-hidden bg-[var(--admin-surface-2)] border border-[var(--admin-border-soft)] group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={upload.url}
                alt="Preview"
                className="w-full h-full object-cover"
                onError={() => {
                  setUploadError("Could not load preview from URL");
                }}
              />
              <div className="absolute top-2 right-2 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-2 py-1 rounded-[4px] bg-black/70 text-white text-[11px] font-medium backdrop-blur hover:bg-black"
                >
                  Change File
                </button>
                <button
                  type="button"
                  onClick={() => setUpload((u) => ({ ...u, url: "" }))}
                  className="p-1 rounded-[4px] bg-black/70 text-white hover:bg-[var(--admin-danger)] backdrop-blur"
                >
                  <X size={14} strokeWidth={2} />
                </button>
              </div>
            </div>
          ) : (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-[var(--admin-border)] hover:border-[var(--admin-accent)] rounded-[8px] p-6 text-center cursor-pointer transition-colors bg-[var(--admin-surface-2)]/30 hover:bg-[var(--admin-surface-2)]/60"
            >
              <FileUp size={24} className="mx-auto text-[var(--admin-text-muted)] mb-2" strokeWidth={1.75} />
              <p className="text-[13px] font-medium text-[var(--admin-text)]">Click to choose image from your computer</p>
              <p className="text-[11px] text-[var(--admin-text-muted)] mt-1">Supports JPG, PNG, WebP, SVG (Max 5 MB)</p>
            </div>
          )}

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-[var(--admin-border-soft)]"></div>
            <span className="flex-shrink mx-3 text-[10px] uppercase tracking-wider text-[var(--admin-text-muted)]">or paste image url</span>
            <div className="flex-grow border-t border-[var(--admin-border-soft)]"></div>
          </div>

          <AdminField
            label="Image URL"
            error={uploadError && !upload.url.trim() ? uploadError : undefined}
            helper="Direct link to JPG / PNG / WebP"
          >
            <AdminInput
              value={upload.url}
              onChange={(e) => {
                setUpload((u) => ({ ...u, url: e.target.value }));
                setUploadError("");
              }}
              placeholder="https://images.unsplash.com/photo-..."
            />
          </AdminField>
          <AdminField
            label="Caption"
            required
            error={uploadError && upload.url.trim() && !upload.caption.trim() ? uploadError : undefined}
          >
            <AdminTextarea
              value={upload.caption}
              onChange={(e) => {
                setUpload((u) => ({ ...u, caption: e.target.value }));
                setUploadError("");
              }}
              rows={2}
              placeholder="Brief alt text / description used for SEO and hover labels."
            />
          </AdminField>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AdminField label="Category" required>
              <AdminSelect
                value={upload.category}
                onChange={(e) => setUpload((u) => ({ ...u, category: e.target.value as GalleryCategory }))}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {CATEGORY_LABELS[c]}
                  </option>
                ))}
              </AdminSelect>
            </AdminField>
            <AdminField label="Featured" helper="Featured images appear on the homepage.">
              <button
                type="button"
                onClick={() => setUpload((u) => ({ ...u, featured: !u.featured }))}
                className={cn(
                  "h-9 w-full inline-flex items-center justify-center gap-2 border rounded-[6px] text-[13px] font-medium transition-colors",
                  upload.featured
                    ? "bg-[var(--admin-accent-soft)] text-[var(--admin-accent)] border-[var(--admin-accent-border)]"
                    : "bg-[var(--admin-surface)] text-[var(--admin-text-secondary)] border-[var(--admin-border)] hover:text-[var(--admin-text)] hover:bg-[var(--admin-surface-2)]"
                )}
              >
                <Star size={14} strokeWidth={2} className={cn(upload.featured && "fill-current")} />
                {upload.featured ? "Yes, mark featured" : "No, not featured"}
              </button>
            </AdminField>
          </div>
          {uploadError && upload.url.trim() && upload.caption.trim() && (
            <p className="text-[12px] text-[var(--admin-danger)]">{uploadError}</p>
          )}
        </div>
      </AdminDialog>

      {/* ─────── Edit Dialog ─────── */}
      <AdminDialog
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Image"
        description="Update the caption and category for this gallery image."
        size="md"
        footer={
          <div className="flex items-center justify-end gap-2">
            <AdminButton variant="ghost" onClick={() => setEditOpen(false)}>
              Cancel
            </AdminButton>
            <AdminButton variant="primary" onClick={saveEdit}>
              Save Changes
            </AdminButton>
          </div>
        }
      >
        <div className="space-y-4">
          <input
            type="file"
            ref={editFileInputRef}
            onChange={handleEditFileSelect}
            accept="image/*"
            className="hidden"
          />
          {editUrl && (
            <div className="relative h-36 rounded-[6px] overflow-hidden bg-[var(--admin-surface-2)] border border-[var(--admin-border-soft)] group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={editUrl} alt={editCaption} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => editFileInputRef.current?.click()}
                className="absolute top-2 right-2 px-2 py-1 rounded-[4px] bg-black/70 text-white text-[11px] font-medium backdrop-blur hover:bg-black"
              >
                Change Image
              </button>
            </div>
          )}
          <AdminField label="Caption" required>
            <AdminTextarea
              value={editCaption}
              onChange={(e) => setEditCaption(e.target.value)}
              rows={2}
            />
          </AdminField>
          <AdminField label="Category">
            <AdminSelect
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value as GalleryCategory)}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {CATEGORY_LABELS[c]}
                </option>
              ))}
            </AdminSelect>
          </AdminField>
        </div>
      </AdminDialog>

      {/* ─────── Delete Confirmation ─────── */}
      <AdminDialog
        open={confirmDelete !== null}
        onClose={() => setConfirmDelete(null)}
        title="Delete image"
        description="This permanently removes the image from the gallery. This action cannot be undone."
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
          <div className="flex items-start gap-3 rounded-[6px] bg-[var(--admin-danger-soft)] border border-[var(--admin-danger-border)] px-3 py-2.5">
            <div className="h-10 w-10 flex-shrink-0 rounded-[4px] overflow-hidden bg-[var(--admin-surface-2)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={confirmDelete.url} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-medium text-[var(--admin-text)] truncate">{confirmDelete.caption}</p>
              <p className="text-[11px] text-[var(--admin-text-secondary)] mt-0.5 capitalize">
                {CATEGORY_LABELS[confirmDelete.category]} · uploaded {confirmDelete.uploadedAt}
              </p>
            </div>
          </div>
        )}
      </AdminDialog>
    </div>
  );
}
