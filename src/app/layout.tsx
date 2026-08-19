import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import SiteShell from "@/components/layout/SiteShell";
import { SITE } from "@/lib/constants";

export const metadata = {
  title: `${SITE.fullName} | Terrace Bar & Lounge in Indirapuram`,
  description: SITE.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          <SiteShell>{children}</SiteShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
