"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { Save, Upload, RotateCcw, Check, AlertCircle, Store, Clock, IndianRupee, Trash2, Image as ImageIcon } from "lucide-react";
import { DEMO_SETTINGS } from "@/lib/demo-data";
import { getSiteSettings, saveSiteSettings } from "@/lib/admin-store";
import { PageHeader } from "@/components/admin-ui/PageHeader";
import AdminButton from "@/components/admin-ui/Button";
import { AdminField, AdminInput, AdminSelect } from "@/components/admin-ui/Input";
import { AdminSection } from "@/components/admin-ui/Section";
import { StatusBadge } from "@/components/admin-ui/StatusBadge";

type SettingsState = typeof DEMO_SETTINGS;

const CURRENCIES = [
  { code: "INR", symbol: "₹", label: "Indian Rupee (₹)" },
  { code: "USD", symbol: "$", label: "US Dollar ($)" },
  { code: "GBP", symbol: "£", label: "British Pound (£)" },
  { code: "EUR", symbol: "€", label: "Euro (€)" },
  { code: "AED", symbol: "د.إ", label: "UAE Dirham (د.إ)" },
];

export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsState>(DEMO_SETTINGS);
  const [saved, setSaved] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [saving, setSaving] = useState(false);

  const logoInputRef = useRef<HTMLInputElement>(null);
  const faviconInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSettings(getSiteSettings());
  }, []);

  const markChanged = useCallback(() => {
    setHasChanges(true);
    setSaved(false);
  }, []);

  function handleSave() {
    setSaving(true);
    saveSiteSettings(settings);
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
      setHasChanges(false);
      setTimeout(() => setSaved(false), 2200);
    }, 260);
  }

  function handleReset() {
    setSettings(DEMO_SETTINGS);
    saveSiteSettings(DEMO_SETTINGS);
    setHasChanges(false);
    setSaved(false);
  }

  function handleFieldChange<K extends keyof SettingsState>(key: K, val: SettingsState[K]) {
    markChanged();
    setSettings((s) => ({ ...s, [key]: val }));
  }

  function handleCurrencyCode(code: string) {
    const match = CURRENCIES.find((c) => c.code === code);
    markChanged();
    setSettings((s) => ({
      ...s,
      currency: code,
      currencySymbol: match?.symbol ?? s.currencySymbol,
    }));
  }

  function handleLogoFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      alert("File size exceeds 3MB limit.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        handleFieldChange("logoUrl", reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function handleFaviconFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1 * 1024 * 1024) {
      alert("File size exceeds 1MB limit.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        handleFieldChange("faviconUrl", reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function removeLogo() {
    handleFieldChange("logoUrl", "");
  }

  function removeFavicon() {
    handleFieldChange("faviconUrl", "");
  }

  return (
    <div className="space-y-5 max-w-3xl">
      <PageHeader
        breadcrumbs={[{ label: "Admin", href: "/admin/dashboard" }, { label: "Administration" }, { label: "Settings" }]}
        title="Settings"
        description="System-wide configuration for the brand, booking engine and currency display."
      />

      <AdminSection
        title="Branding"
        description="Public-facing identity shown across the website and admin panel."
        bodyClassName="px-5 py-4 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AdminField label="Restaurant Name" required className="sm:col-span-2">
            <AdminInput
              value={settings.restaurantName}
              onChange={(e) => handleFieldChange("restaurantName", e.target.value)}
              placeholder="Khumari"
            />
          </AdminField>
          <AdminField label="Tagline" helper="Used in page titles, meta description and footer." className="sm:col-span-2">
            <AdminInput
              value={settings.tagline}
              onChange={(e) => handleFieldChange("tagline", e.target.value)}
              placeholder="Terrace Bar & Lounge"
            />
          </AdminField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div>
            <AdminField
              label="Logo"
              helper="PNG, SVG, JPG, or WebP. Max 3 MB."
            >
              <div className="flex items-center gap-3">
                <div className="h-14 w-14 flex-shrink-0 rounded-[6px] bg-[var(--admin-surface-2)] border border-[var(--admin-border)] inline-flex items-center justify-center text-[var(--admin-accent)] overflow-hidden">
                  {settings.logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={settings.logoUrl} alt="Logo preview" className="h-full w-full object-contain p-1" />
                  ) : (
                    <Store size={22} strokeWidth={1.75} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <input
                    type="file"
                    ref={logoInputRef}
                    onChange={handleLogoFile}
                    accept="image/png,image/svg+xml,image/jpeg,image/webp"
                    className="hidden"
                  />
                  <div className="flex items-center gap-2 flex-wrap">
                    <AdminButton
                      size="sm"
                      variant="secondary"
                      leftIcon={<Upload size={13} strokeWidth={2} />}
                      onClick={() => logoInputRef.current?.click()}
                    >
                      {settings.logoUrl ? "Change Logo" : "Upload Logo"}
                    </AdminButton>
                    {settings.logoUrl && (
                      <AdminButton
                        size="sm"
                        variant="ghost"
                        leftIcon={<Trash2 size={13} strokeWidth={2} />}
                        onClick={removeLogo}
                        className="text-[var(--admin-danger)] hover:bg-[var(--admin-danger-soft)]"
                      >
                        Remove
                      </AdminButton>
                    )}
                  </div>
                  <p className="text-[10px] text-[var(--admin-text-muted)] mt-1.5">PNG, SVG, JPG · Max 3 MB</p>
                </div>
              </div>
            </AdminField>
          </div>
          <div>
            <AdminField label="Favicon" helper="ICO, PNG, or SVG. 32×32 px minimum.">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 flex-shrink-0 rounded-[4px] bg-[var(--admin-surface-2)] border border-[var(--admin-border-soft)] inline-flex items-center justify-center text-[var(--admin-accent)] text-[13px] font-semibold tracking-wide overflow-hidden">
                  {settings.faviconUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={settings.faviconUrl} alt="Favicon" className="h-full w-full object-contain p-0.5" />
                  ) : (
                    settings.restaurantName?.[0]?.toUpperCase() || "K"
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <input
                    type="file"
                    ref={faviconInputRef}
                    onChange={handleFaviconFile}
                    accept="image/x-icon,image/png,image/svg+xml,image/jpeg"
                    className="hidden"
                  />
                  <div className="flex items-center gap-2 flex-wrap">
                    <AdminButton
                      size="sm"
                      variant="secondary"
                      leftIcon={<Upload size={13} strokeWidth={2} />}
                      onClick={() => faviconInputRef.current?.click()}
                    >
                      {settings.faviconUrl ? "Change Favicon" : "Upload Favicon"}
                    </AdminButton>
                    {settings.faviconUrl && (
                      <AdminButton
                        size="sm"
                        variant="ghost"
                        leftIcon={<Trash2 size={13} strokeWidth={2} />}
                        onClick={removeFavicon}
                        className="text-[var(--admin-danger)] hover:bg-[var(--admin-danger-soft)]"
                      >
                        Remove
                      </AdminButton>
                    )}
                  </div>
                  <p className="text-[10px] text-[var(--admin-text-muted)] mt-1.5">ICO, PNG · 32×32 px</p>
                </div>
              </div>
            </AdminField>
          </div>
        </div>
      </AdminSection>

      <AdminSection
        title="Booking Rules"
        description="Controls available time slots and table capacity throughout the booking engine."
        bodyClassName="px-5 py-4 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AdminField label="Open Time" required helper="Earliest bookable slot each day.">
            <AdminInput
              type="time"
              value={settings.openTime}
              onChange={(e) => handleFieldChange("openTime", e.target.value)}
            />
          </AdminField>
          <AdminField label="Close Time" required helper="Kitchen closing and last booking slot.">
            <AdminInput
              type="time"
              value={settings.closeTime}
              onChange={(e) => handleFieldChange("closeTime", e.target.value)}
            />
          </AdminField>
          <AdminField
            label="Slot Duration"
            helper="Length of each booking window in the calendar."
          >
            <div className="relative">
              <AdminInput
                type="number"
                min={15}
                step={15}
                value={settings.bookingSlotDuration}
                onChange={(e) => handleFieldChange("bookingSlotDuration", Number(e.target.value))}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-[var(--admin-text-muted)] tabular-nums">
                min
              </span>
            </div>
          </AdminField>
          <AdminField
            label="Max Guests per Slot"
            helper="Upper limit for party size when booking a single time slot."
          >
            <div className="relative">
              <AdminInput
                type="number"
                min={1}
                step={1}
                value={settings.maxGuestsPerSlot}
                onChange={(e) => handleFieldChange("maxGuestsPerSlot", Number(e.target.value))}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-[var(--admin-text-muted)] tabular-nums">
                pax
              </span>
            </div>
          </AdminField>
        </div>

        <div className="rounded-[6px] bg-[var(--admin-surface-2)] border border-[var(--admin-border-soft)] px-3 py-2.5">
          <div className="flex items-center gap-2 text-[11px] text-[var(--admin-text-secondary)]">
            <Clock size={13} strokeWidth={2} />
            <span>
              Bookings are offered every{" "}
              <span className="font-medium text-[var(--admin-text)] tabular-nums">
                {settings.bookingSlotDuration} min
              </span>{" "}
              from{" "}
              <span className="font-medium text-[var(--admin-text)] tabular-nums">
                {settings.openTime}
              </span>{" "}
              to{" "}
              <span className="font-medium text-[var(--admin-text)] tabular-nums">
                {settings.closeTime}
              </span>
              , up to{" "}
              <span className="font-medium text-[var(--admin-text)] tabular-nums">
                {settings.maxGuestsPerSlot} guests
              </span>{" "}
              per slot.
            </span>
          </div>
        </div>
      </AdminSection>

      <AdminSection
        title="Currency & Locale"
        description="Affects how prices are displayed across menus, reports and receipts."
        bodyClassName="px-5 py-4 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AdminField label="Currency" required>
            <AdminSelect
              value={settings.currency}
              onChange={(e) => handleCurrencyCode(e.target.value)}
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </AdminSelect>
          </AdminField>
          <AdminField label="Currency Symbol" helper="Used as a prefix for all prices.">
            <div className="relative">
              <AdminInput
                value={settings.currencySymbol}
                maxLength={4}
                onChange={(e) => handleFieldChange("currencySymbol", e.target.value)}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 text-[11px] text-[var(--admin-text-muted)]">
                <IndianRupee size={12} strokeWidth={2} />
                Preview: {settings.currencySymbol}
                <span className="tabular-nums">2,450</span>
              </span>
            </div>
          </AdminField>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge tone="neutral" icon={<IndianRupee size={10} strokeWidth={2} />} dot={false}>
            Active currency · {settings.currency} {settings.currencySymbol}
          </StatusBadge>
        </div>
      </AdminSection>

      {/* Sticky save bar */}
      <div className="sticky bottom-4 -mx-1 px-1 z-10">
        <div className="flex items-center justify-between gap-3 border rounded-[8px] bg-[var(--admin-surface)] border-[var(--admin-border)] px-4 py-3 shadow-lg">
          <div className="flex items-center gap-2 min-w-0">
            {saved ? (
              <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--admin-success)]">
                <Check size={14} strokeWidth={2.25} />
                Settings saved
              </span>
            ) : hasChanges ? (
              <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--admin-warning)]">
                <AlertCircle size={14} strokeWidth={2} />
                Unsaved changes
              </span>
            ) : (
              <span className="text-[12px] text-[var(--admin-text-muted)]">
                Configuration is up to date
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
              {saved ? "Saved" : hasChanges ? "Save Settings" : "Save"}
            </AdminButton>
          </div>
        </div>
      </div>
    </div>
  );
}
