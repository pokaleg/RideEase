"use client";

import { useEffect, useState } from "react";
import { Card, CardBody } from "@nextui-org/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Car, CalendarDays, CreditCard, Users, ArrowRight } from "lucide-react";
import LoadingState from "@/components/ui/LoadingState";

interface DashboardStats {
  totalVehicles: number;
  totalBookings: number;
  totalPayments: number;
  activeBookings: number;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats>({
    totalVehicles: 0,
    totalBookings: 0,
    totalPayments: 0,
    activeBookings: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    fetchDashboardStats(token);
  }, [router]);

  const fetchDashboardStats = async (token: string) => {
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [vehiclesRes, bookingsRes, paymentsRes] = await Promise.all([
        fetch("http://localhost:8080/api/v1/admin/vehicles/all", { headers }),
        fetch("http://localhost:8080/api/v1/customer/bookings/all", { headers }),
        fetch("http://localhost:8080/api/v1/customer/payments/all", { headers }),
      ]);

      const vehicles = vehiclesRes.ok ? await vehiclesRes.json() : [];
      const bookings = bookingsRes.ok ? await bookingsRes.json() : [];
      const payments = paymentsRes.ok ? await paymentsRes.json() : [];

      setStats({
        totalVehicles: Array.isArray(vehicles) ? vehicles.length : 0,
        totalBookings: Array.isArray(bookings) ? bookings.length : 0,
        totalPayments: Array.isArray(payments) ? payments.length : 0,
        activeBookings: Array.isArray(bookings)
          ? bookings.filter((b: any) => b.bookingStatus !== "Cancelled").length
          : 0,
      });
    } catch (err) {
      setError("Failed to load dashboard data");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return <LoadingState message="Loading dashboard..." />;
  if (error) return (
    <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-sm">
      {error}
    </div>
  );

  const statCards = [
    { label: "Total Vehicles", value: stats.totalVehicles, icon: Car, color: "text-primary", bg: "bg-primary/10" },
    { label: "Total Bookings", value: stats.totalBookings, icon: CalendarDays, color: "text-accent", bg: "bg-accent/10" },
    { label: "Total Payments", value: stats.totalPayments, icon: CreditCard, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { label: "Active Bookings", value: stats.activeBookings, icon: Users, color: "text-violet-400", bg: "bg-violet-500/10" },
  ];

  const quickActions = [
    { label: "Manage Vehicles", desc: "Add, edit or remove vehicles", icon: Car, href: "/admin/dashboard/vehicles" },
    { label: "View Bookings", desc: "Manage customer bookings", icon: CalendarDays, href: "/admin/dashboard/bookings" },
    { label: "Payment History", desc: "View all transactions", icon: CreditCard, href: "/admin/dashboard/transactions" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-2">Overview</p>
        <h2 className="text-3xl font-bold text-white">Dashboard</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="glass border border-white/5">
              <CardBody className="flex flex-row items-center gap-4 p-6">
                <div className={`p-3 rounded-xl ${stat.bg}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</p>
                  <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link key={action.href} href={action.href}>
                <Card className="glass border border-white/5 hover:border-primary/30 transition-all duration-300 cursor-pointer group">
                  <CardBody className="flex flex-row items-center gap-4 p-6">
                    <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold">{action.label}</h3>
                      <p className="text-sm text-slate-400">{action.desc}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-primary transition-colors" />
                  </CardBody>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
