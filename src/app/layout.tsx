import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ThemeProvider from "@/components/ThemeProvider";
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
          <Header />
          <main className="pt-[108px]">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
