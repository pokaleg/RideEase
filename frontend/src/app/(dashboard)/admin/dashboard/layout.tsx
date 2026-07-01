"use client";

import { Button } from "@nextui-org/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Users,
  Truck,
  ClipboardCheck,
  LogOut,
  DollarSignIcon,
} from "lucide-react";
import { authService } from "@/services/auth.service";

const adminNavItems = [
  { label: "Overview", href: "/admin/dashboard", icon: LayoutGrid },
  { label: "Users", href: "/admin/dashboard/users", icon: Users },
  { label: "Vehicles", href: "/admin/dashboard/vehicles", icon: Truck },
  { label: "Bookings", href: "/admin/dashboard/bookings", icon: ClipboardCheck },
  { label: "Transactions", href: "/admin/dashboard/transactions", icon: DollarSignIcon },
];

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const handleLogout = () => {
    authService.logout();
  };

  return (
    <div className="min-h-screen bg-gradient-main">
      {/* Admin Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/admin/dashboard" className="font-extrabold text-xl tracking-tight">
              <span className="text-gradient">Ride</span>
              <span className="text-white">Ease </span>
              <span className="text-accent text-sm font-medium">Admin</span>
            </Link>
            <div className="flex items-center gap-4">
              <div className="text-slate-400 text-sm">Admin Panel</div>
              <Button
                size="sm"
                variant="flat"
                onPress={handleLogout}
                className="bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20"
                startContent={<LogOut size={14} />}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex pt-16">
        <aside className="w-64 fixed left-0 top-16 bottom-0 border-r border-white/5 bg-dark/50 backdrop-blur-sm">
          <nav className="p-4 space-y-1">
            {adminNavItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/admin/dashboard"
                  ? pathname === item.href
                  : pathname === item.href || pathname.startsWith(item.href + "/");

              return (
                <Button
                  key={item.href}
                  as={Link}
                  href={item.href}
                  className={`w-full justify-start ${
                    isActive
                      ? "bg-gradient-accent text-white font-semibold shadow-lg shadow-primary/20"
                      : "bg-transparent text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                  radius="lg"
                  startContent={<Icon size={18} />}>
                  {item.label}
                </Button>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 ml-64 p-8">{children}</main>
      </div>
    </div>
  );
}
