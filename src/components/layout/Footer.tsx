import Link from "next/link";
import Image from "next/image";
import { SITE, FOOTER_LINKS } from "@/lib/constants";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/", // update with actual page URL
    bgColor: "#1877F2",
    svg: (
      <svg viewBox="0 0 24 24" fill="white" className="h-4 w-4">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.791-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.883v2.261h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/", // update with actual handle URL
    bgColor: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
    svg: (
      <svg viewBox="0 0 24 24" fill="white" className="h-4 w-4">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: `https://wa.me/${SITE.whatsapp}?text=Hi%2C%20I%20would%20like%20to%20make%20a%20reservation%20at%20Khumari.`,
    bgColor: "#25D366",
    svg: (
      <svg viewBox="0 0 24 24" fill="white" className="h-4 w-4">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
      </svg>
    ),
  },
];

const orderingLinks = [
  {
    label: "Swiggy",
    href: SITE.swiggy,
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-fcM1u7PabQFtWUuF66EhrQTlSVDklAWPWJoHVsEQ9w&s=10",
  },
  {
    label: "Zomato",
    href: SITE.zomato,
    icon: "https://www.citypng.com/public/uploads/preview/zomato-round-logo-icon-701751694968327lvye6zxamg.png",
  },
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

            {/* Social Icons */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full transition-opacity hover:opacity-80"
                  style={{
                    background: social.bgColor,
                  }}
                >
                  {social.svg}
                </a>
              ))}
            </div>

            {/* Order Online */}
            <div className="mt-6">
              <p className="mb-3 text-[10px] tracking-[0.18em] text-foreground/50 uppercase">
                Order Online
              </p>
              <div className="flex flex-col gap-2.5">
                {orderingLinks.map((platform) => (
                  <a
                    key={platform.label}
                    href={platform.href}
                    aria-label={`Order on ${platform.label}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-2.5 rounded-full border border-border px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <span className="flex h-10 w-10 shrink-0 overflow-hidden rounded-full">
                      <Image
                        src={platform.icon}
                        alt={platform.label}
                        width={38}
                        height={38}
                        className="h-full w-full object-cover"
                        unoptimized
                      />
                    </span>
                    <span className="tracking-wide">
                      Order on{" "}
                      <span className="font-medium text-foreground/80">
                        {platform.label}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* About Links */}
          <div>
            <h4 className="mb-5 text-[11px] tracking-[0.2em] text-foreground/80 uppercase">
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
            <h4 className="mb-5 text-[11px] tracking-[0.2em] text-foreground/80 uppercase">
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
            <h4 className="mb-5 text-[11px] tracking-[0.2em] text-foreground/80 uppercase">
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
              <li>
                <a
                  href={`https://wa.me/${SITE.whatsapp}?text=Hi%2C%20I%20would%20like%20to%20make%20a%20reservation%20at%20Khumari.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  w. WhatsApp Us
                </a>
              </li>
            </ul>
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
