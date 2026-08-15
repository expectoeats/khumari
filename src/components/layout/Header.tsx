"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { MapPin, Phone, Search, ChevronDown, Menu, X } from "lucide-react";
import { SITE, NAV_LINKS } from "@/lib/constants";
import Button from "@/components/ui/Button";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<number | null>(null);
  const pathname = usePathname();

  const handleDropdownOpen = (label: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setOpenDropdown(label);
  };

  const handleDropdownClose = (label: string) => {
    dropdownTimeoutRef.current = window.setTimeout(() => {
      if (openDropdown === label) {
        setOpenDropdown(null);
      }
      dropdownTimeoutRef.current = null;
    }, 150); // 150ms delay before closing
  };

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []); // Empty deps means run once on mount, cleanup on unmount

  return (
    <header className="fixed top-0 z-50 w-full  bg-background/95 backdrop-blur-sm">
      {/* Top Bar */}
      <div className="border-b border-border ">
        <div className="container-custom flex items-center justify-between px-4 py-2.5 text-xs md:px-8">
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <span className="flex items-center lg:text-[15px] text-[13px] gap-1.5 text-muted">
              <MapPin size={11} className="text-accent shrink-0" />
              <span className="hidden sm:inline">{SITE.address}</span>
              <span className="sm:hidden">Indirapuram, Ghaziabad</span>
            </span>
            <a
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-1.5 text-muted hover:text-accent transition-colors"
            >
              <Phone size={11} className="text-accent shrink-0" />
              {SITE.phone}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button aria-label="Search" className="text-muted hover:text-accent transition-colors">
              <Search size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="border-b border-border">
        <div className="container-custom flex items-center justify-between px-4 py-4 md:px-8">
          <Link
            href="/"
            className="font-sans text-xl tracking-[0.22em] text-foreground hover:text-accent transition-colors md:text-2xl"
          >
            {SITE.name.toUpperCase()}
          </Link>

          <nav className="hidden items-center gap-7  lg:flex">
            {NAV_LINKS.map((link) =>
              "children" in link && link.children ? (
<div
                   key={link.label}
                   className="relative"
                   onMouseEnter={() => handleDropdownOpen(link.label)}
                   onMouseLeave={() => handleDropdownClose(link.label)}
                 >
                  <button
                    className={cn(
                      "flex items-center gap-1 text-[13px] tracking-[0.18em] transition-colors",
                      link.children.some((c) => c.href === pathname)
                        ? "text-accent"
                        : "text-foreground/75 hover:text-accent"
                    )}
                  >
                    {link.label}
                    <ChevronDown
                      size={11}
                      className={cn(
                        "transition-transform duration-200",
                        openDropdown === link.label ? "rotate-180" : ""
                      )}
                    />
                  </button>
{openDropdown === link.label && (
                     <div className="absolute left-0 top-full min-w-[170px] border border-border bg-background py-2 shadow-2xl shadow-black/20">
                       {link.children.map((child) => (
                         <Link
                           key={child.href}
                           href={child.href}
                           className={cn(
                             "block px-5 py-2.5 text-[14px] tracking-wide transition-colors",
                             pathname === child.href
                               ? "text-accent bg-accent/5"
                               : "text-foreground/70 hover:bg-accent/10 hover:text-accent"
                           )}
                         >
                           {child.label}
                         </Link>
                       ))}
                     </div>
                   )}
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "text-[13px] tracking-[0.18em] transition-colors",
                    pathname === link.href
                      ? "text-accent"
                      : "text-foreground/75 hover:text-accent"
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden lg:block">
            <Button href="/reservation" className="text-[14px]" size="md">
              Book a Table
            </Button>
          </div>

          <button
            className="lg:hidden text-foreground/80 hover:text-accent transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-b border-border bg-background lg:hidden">
          <nav className="container-custom flex flex-col gap-1 px-4 py-4">
            {NAV_LINKS.map((link) =>
              "children" in link && link.children ? (
                <div key={link.label}>
                  <p className="px-2 py-2 text-[10px]  tracking-[0.2em] text-accent uppercase">
                    {link.label}
                  </p>
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "block px-4 py-2 text-sm transition-colors",
                        pathname === child.href ? "text-accent" : "text-foreground/60 hover:text-accent"
                      )}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "px-2 py-2.5 text-sm tracking-widest transition-colors",
                    pathname === link.href ? "text-accent" : "text-foreground/75 hover:text-accent"
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
            <div className="mt-4 px-2">
              <Button href="/reservation" size="sm" className="w-full">
                Book a Table
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
