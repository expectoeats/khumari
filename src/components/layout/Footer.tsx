import Link from "next/link";
import { SITE, FOOTER_LINKS } from "@/lib/constants";

const socialLinks = [
  { label: "Facebook", href: "#", icon: "f" },
  { label: "Twitter", href: "#", icon: "𝕏" },
  { label: "Instagram", href: "#", icon: "◎" },
  { label: "YouTube", href: "#", icon: "▶" },
];

export default function Footer() {
  return (
    <footer
      className="border-t border-border"
      style={{ backgroundColor: "var(--footer-bg)" }}
    >
      <div className="container-custom px-4 py-16 md:px-8 md:py-20 lg:px-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-sans text-2xl tracking-[0.22em] text-foreground hover:text-accent transition-colors"
            >
              {SITE.name.toUpperCase()}
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              {SITE.shortDescription}
            </p>
          </div>

          {/* About Links */}
          <div>
            <h4 className="mb-5 text-[11px] font-semibold tracking-[0.2em] text-foreground/80 uppercase">
              About Us
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.about.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Links */}
          <div>
            <h4 className="mb-5 text-[11px] font-semibold tracking-[0.2em] text-foreground/80 uppercase">
              All Menu
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.menu.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-5 text-[11px] font-semibold tracking-[0.2em] text-foreground/80 uppercase">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-muted">
              <li className="leading-relaxed">{SITE.address}</li>
              <li>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="hover:text-accent transition-colors"
                >
                  t. {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-accent transition-colors"
                >
                  e. {SITE.email}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-xs text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container-custom flex flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted/70 sm:flex-row md:px-8">
          <p>Copyright © {new Date().getFullYear()} {SITE.name}</p>
          <div className="flex gap-5">
            <Link href="#" className="hover:text-accent transition-colors">
              Privacy
            </Link>
            <Link href="#" className="hover:text-accent transition-colors">
              Term of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
