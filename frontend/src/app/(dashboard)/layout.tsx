"use client";

import { AuthGuard } from "@/components/guard/AuthGuard";
import { DashboardNavbar } from "@/components/layout/DashboardNavbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-gradient-main">
        <DashboardNavbar />
        <main className="container mx-auto px-4 py-8">{children}</main>
      </div>
    </AuthGuard>
  );
}
