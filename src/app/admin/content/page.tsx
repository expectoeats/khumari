"use client";

import { useState, useCallback, useEffect } from "react";
import { Save, RotateCcw, Home, BookOpen, Clock, Phone, Globe, Check, AlertCircle } from "lucide-react";
import { DEMO_CONTENT } from "@/lib/demo-data";
import { getSiteContent, saveSiteContent } from "@/lib/admin-store";
import { PageHeader } from "@/components/admin-ui/PageHeader";
import AdminButton from "@/components/admin-ui/Button";
import { AdminSection } from "@/components/admin-ui/Section";
import { AdminField, AdminInput, AdminTextarea } from "@/components/admin-ui/Input";
import { cn } from "@/lib/utils";

type ContentState = typeof DEMO_CONTENT;

export default function ContentPage() {
  const [content, setContent] = useState<ContentState>(DEMO_CONTENT);
  const [saved, setSaved] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setContent(getSiteContent());
  }, []);

  const markChanged = useCallback(() => {
    setHasChanges(true);
    setSaved(false);
  }, []);

  function handleSave() {
    setSaving(true);
    saveSiteContent(content);
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
      setHasChanges(false);
      setTimeout(() => setSaved(false), 2200);
    }, 260);
  }

  function handleReset() {
    setContent(DEMO_CONTENT);
    saveSiteContent(DEMO_CONTENT);
    setHasChanges(false);
    setSaved(false);
  }

  function setAt<K1 extends keyof ContentState>(key: K1, value: ContentState[K1]) {
    markChanged();
    setContent((prev) => ({ ...prev, [key]: value }));
  }

  function setNested<K1 extends "openingHours" | "socialLinks", K2 extends keyof ContentState[K1]>(
    parent: K1,
    key: K2,
    value: ContentState[K1][K2]
  ) {
    markChanged();
    setContent((prev) => ({
      ...prev,
      [parent]: {
        ...prev[parent],
        [key]: value,
      },
    }));
  }

  return (
    <div className="space-y-5 max-w-3xl">
      <PageHeader
        breadcrumbs={[{ label: "Admin", href: "/admin/dashboard" }, { label: "Content" }, { label: "Site Content" }]}
        title="Site Content"
        description="Update copy and contact information shown across the public-facing website."
      />

      <AdminSection
        title="Homepage"
        description="Hero section content on the landing page."
        bodyClassName="px-5 py-4 space-y-4"
      >
        <AdminField label="Hero Title" required helper="Large prominent heading at the top of the page.">
          <AdminInput
            value={content.heroTitle}
            onChange={(e) => setAt("heroTitle", e.target.value)}
          />
        </AdminField>
        <AdminField label="Hero Subtitle" helper="Supporting line shown below the hero title. Usually shorter than the title.">
          <AdminInput
            value={content.heroSubtitle}
            onChange={(e) => setAt("heroSubtitle", e.target.value)}
          />
        </AdminField>
      </AdminSection>

      <AdminSection
        title="About Section"
        description="Story copy shown in the About section."
        bodyClassName="px-5 py-4 space-y-4"
      >
        <AdminField label="Section Title" required>
          <AdminInput
            value={content.aboutTitle}
            onChange={(e) => setAt("aboutTitle", e.target.value)}
          />
        </AdminField>
        <AdminField label="About Text" helper="Typically 2–5 sentences. Used for SEO and brand storytelling.">
          <AdminTextarea
            value={content.aboutText}
            onChange={(e) => setAt("aboutText", e.target.value)}
            rows={5}
          />
        </AdminField>
      </AdminSection>

      <AdminSection
        title="Opening Hours"
        description="Displayed in the footer and on the contact page."
        bodyClassName="px-5 py-4 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AdminField label="Weekdays (Mon–Fri)" helper="e.g. 12:00 PM – 11:00 PM">
            <AdminInput
              value={content.openingHours.weekdays}
              onChange={(e) => setNested("openingHours", "weekdays", e.target.value)}
            />
          </AdminField>
          <AdminField label="Weekends (Sat–Sun)" helper="e.g. 11:00 AM – 11:30 PM">
            <AdminInput
              value={content.openingHours.weekends}
              onChange={(e) => setNested("openingHours", "weekends", e.target.value)}
            />
          </AdminField>
        </div>
      </AdminSection>

      <AdminSection
        title="Contact Details"
        description="Displayed in the footer, header contact area and contact page."
        bodyClassName="px-5 py-4 space-y-4"
      >
        <AdminField label="Phone Number" helper="Shown for bookings and support.">
          <AdminInput
            type="tel"
            value={content.contactPhone}
            onChange={(e) => setAt("contactPhone", e.target.value)}
            placeholder="+91 98765 43210"
          />
        </AdminField>
        <AdminField label="Email Address" helper="Used for the mailto: link on the contact page.">
          <AdminInput
            type="email"
            value={content.contactEmail}
            onChange={(e) => setAt("contactEmail", e.target.value)}
            placeholder="info@khumari.com"
          />
        </AdminField>
        <AdminField label="Address" helper="Full physical address, including city and PIN code.">
          <AdminTextarea
            value={content.contactAddress}
            onChange={(e) => setAt("contactAddress", e.target.value)}
            rows={3}
          />
        </AdminField>
      </AdminSection>

      <AdminSection
        title="Social Links"
        description="URLs for social icons in the footer. Leave empty to hide a platform."
        bodyClassName="px-5 py-4 space-y-4"
      >
        <AdminField label="Instagram URL">
          <AdminInput
            value={content.socialLinks.instagram}
            onChange={(e) => setNested("socialLinks", "instagram", e.target.value)}
            placeholder="https://instagram.com/yourpage"
          />
        </AdminField>
        <AdminField label="Facebook URL">
          <AdminInput
            value={content.socialLinks.facebook}
            onChange={(e) => setNested("socialLinks", "facebook", e.target.value)}
            placeholder="https://facebook.com/yourpage"
          />
        </AdminField>
        <AdminField label="Twitter / X URL">
          <AdminInput
            value={content.socialLinks.twitter}
            onChange={(e) => setNested("socialLinks", "twitter", e.target.value)}
            placeholder="https://twitter.com/yourpage"
          />
        </AdminField>
      </AdminSection>

      {/* Sticky save bar */}
      <div
        className={cn(
          "sticky bottom-4 -mx-1 px-1 z-10",
          (hasChanges || saved) && "animate-in fade-in"
        )}
      >
        <div className="flex items-center justify-between gap-3 border rounded-[8px] bg-[var(--admin-surface)] border-[var(--admin-border)] px-4 py-3 shadow-lg">
          <div className="flex items-center gap-2 min-w-0">
            {saved ? (
              <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--admin-success)]">
                <Check size={14} strokeWidth={2.25} />
                Changes saved successfully
              </span>
            ) : hasChanges ? (
              <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--admin-warning)]">
                <AlertCircle size={14} strokeWidth={2} />
                Unsaved changes
              </span>
            ) : (
              <span className="text-[12px] text-[var(--admin-text-muted)]">
                All content is up to date
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {hasChanges && (
              <AdminButton
                size="sm"
                variant="ghost"
                onClick={handleReset}
                leftIcon={<RotateCcw size={13} strokeWidth={2} />}
              >
                Reset
              </AdminButton>
            )}
            <AdminButton
              size="sm"
              variant="primary"
              onClick={handleSave}
              disabled={!hasChanges || saving}
              loading={saving}
              leftIcon={saved ? <Check size={13} strokeWidth={2.25} /> : <Save size={13} strokeWidth={2} />}
            >
              {saved ? "Saved" : hasChanges ? "Save Changes" : "Save"}
            </AdminButton>
          </div>
        </div>
      </div>
    </div>
  );
}
