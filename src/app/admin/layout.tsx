"use client";

import { usePathname } from "next/navigation";
import { SessionProvider } from "next-auth/react";
import AdminSidebar from "@/components/admin-shell/AdminSidebar";
import AdminTopbar from "@/components/admin-shell/AdminTopbar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginRoute = pathname === "/admin/login";

  if (isLoginRoute) {
    return <SessionProvider>{children}</SessionProvider>;
  }

  return (
    <SessionProvider>
      <div
        className="admin-shell min-h-screen w-full flex"
        style={{ colorScheme: "dark" }}
      >
        <AdminSidebar />

        <div className="min-w-0 flex-1 flex flex-col min-h-screen pl-0 lg:pl-60">
          <AdminTopbar />
          <main className="flex-1 min-w-0">
            <div className="max-w-[1400px] w-full mx-auto px-4 lg:px-6 py-5 lg:py-6">
              {children}
            </div>
          </main>
        </div>
      </div>
    </SessionProvider>
  );
}
