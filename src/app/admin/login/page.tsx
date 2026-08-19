"use client";

import { useState, FormEvent } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ArrowRight, Store, MapPin, Sparkles } from "lucide-react";
import AdminButton from "@/components/admin-ui/Button";
import { AdminInput, AdminField } from "@/components/admin-ui/Input";
import { SITE } from "@/lib/constants";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@khumari.com");
  const [password, setPassword] = useState("admin123");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      setError("Invalid email or password. Please try again.");
    } else {
      router.push("/admin/dashboard");
      router.refresh();
    }
    setLoading(false);
  }

  return (
    <main className="admin-shell min-h-screen w-full flex bg-[var(--admin-bg)]" style={{ colorScheme: "dark" }}>
      {/* Left side — Full-height atmospheric brand image container */}
      <section className="hidden lg:relative lg:flex lg:flex-col lg:w-[50%] xl:w-[55%] min-h-screen overflow-hidden select-none border-r border-[var(--admin-border)]">
        {/* Background Image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-2.jpg"
          alt="Khumari Terrace Bar & Lounge"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Multi-layered dark ambient scrim for readable typography */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0F] via-[#0B0C0F]/65 to-[#0B0C0F]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0B0C0F]/30 to-[#0B0C0F]/90" />

        {/* Content overlaid on image */}
        <div className="relative z-10 flex flex-col justify-between h-full p-10 xl:p-14">
          {/* Top: Brand Header */}
          <div className="flex items-center gap-3">
            <div>
              <div className="text-[13px] font-semibold text-[var(--admin-text)] tracking-tight leading-none">
                {SITE.name}
              </div>
              <div className="text-[10.5px] text-[var(--admin-text-secondary)] mt-1 leading-none uppercase tracking-wider">
                Terrace Bar & Lounge · Management
              </div>
            </div>
          </div>

          {/* Center: Editorial Brand Presentation */}
          <div className="max-w-md my-auto py-12">
            <h1 className="text-[32px] font-semibold tracking-tight text-white leading-[1.2]">
              Elevating dining,
              <br />
              <span className="text-[var(--admin-accent)]">night after night.</span>
            </h1>
            <p className="mt-4 text-[13.5px] leading-relaxed text-[var(--admin-text-secondary)]">
              Welcome to the central management desk for {SITE.name}. Manage guest reservations, dining service, culinary catalogue, and staff workflow seamlessly.
            </p>

            <div className="mt-8 flex items-center gap-2 text-[11.5px] text-[var(--admin-text-muted)]">
              <MapPin size={13} strokeWidth={2} className="text-[var(--admin-accent)] shrink-0" />
              <span>Indirapuram, Ghaziabad, UP</span>
            </div>
          </div>

          {/* Bottom: Subtle copyright */}
          <div className="flex items-center justify-between text-[11px] text-[var(--admin-text-muted)] pt-4 border-t border-white/10">
            <span>© {new Date().getFullYear()} {SITE.fullName}</span>
            <span className="tracking-widest uppercase text-[10px]">Operations Console</span>
          </div>
        </div>
      </section>

      {/* Right side — Clean Sign-in Form */}
      <section className="flex-1 flex flex-col justify-center px-6 py-12 sm:px-12 md:px-16 lg:px-16 xl:px-24 min-h-screen">
        <div className="w-full max-w-sm mx-auto">
          {/* Mobile brand header */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <span className="flex h-9 w-9 items-center justify-center rounded-[6px] bg-[var(--admin-accent)] text-[#0B0C0F]">
              <Store size={17} strokeWidth={2.25} />
            </span>
            <div>
              <div className="text-[13px] font-semibold text-[var(--admin-text)] leading-none">
                {SITE.name}
              </div>
              <div className="text-[11px] text-[var(--admin-text-muted)] mt-1 leading-none uppercase tracking-wider">
                Operations Desk
              </div>
            </div>
          </div>

          <div className="mb-7">
            <h2 className="text-[22px] font-semibold tracking-tight text-[var(--admin-text)] leading-tight">
              Sign in
            </h2>
            <p className="mt-1.5 text-[13px] text-[var(--admin-text-secondary)] leading-relaxed">
              Enter your staff credentials to access the management portal.
            </p>
          </div>

          {/* Demo credentials hint */}
          <div className="mb-6 p-3.5 rounded-[6px] border border-[var(--admin-accent-border)] bg-[var(--admin-accent-soft)]">
            <div className="text-[10px] font-semibold text-[var(--admin-accent)] uppercase tracking-wider mb-1">
              Demo Access
            </div>
            <div className="space-y-0.5 text-[12px] tabular-nums text-[var(--admin-text-secondary)]">
              <div>
                Email: <span className="font-medium text-[var(--admin-text)]">admin@khumari.com</span>
              </div>
              <div>
                Password: <span className="font-medium text-[var(--admin-text)]">admin123</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <AdminField label="Email" htmlFor="email" required>
              <AdminInput
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@khumari.com"
                required
                autoComplete="email"
                spellCheck={false}
              />
            </AdminField>

            <AdminField label="Password" htmlFor="password" required>
              <div className="relative">
                <AdminInput
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 h-7 w-7 flex items-center justify-center rounded-[4px] text-[var(--admin-text-muted)] hover:text-[var(--admin-text-secondary)] hover:bg-[var(--admin-surface-2)] transition-colors"
                >
                  {showPassword ? <EyeOff size={15} strokeWidth={2} /> : <Eye size={15} strokeWidth={2} />}
                </button>
              </div>
            </AdminField>

            {error && (
              <div className="px-3.5 py-2.5 rounded-[6px] border border-[var(--admin-danger-border)] bg-[var(--admin-danger-soft)] text-[12px] text-[var(--admin-danger)] leading-relaxed">
                {error}
              </div>
            )}

            <AdminButton
              type="submit"
              variant="primary"
              loading={loading}
              rightIcon={<ArrowRight size={15} strokeWidth={2} />}
              className="w-full h-10 mt-2 font-medium"
            >
              {loading ? "Signing in…" : "Sign in to console"}
            </AdminButton>
          </form>
        </div>
      </section>
    </main>
  );
}
