"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardBody,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Button,
  Chip,
} from "@nextui-org/react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { CalendarDays } from "lucide-react";
import StatusBadge from "@/components/ui/StatusBadge";
import PageHeader from "@/components/ui/PageHeader";
import LoadingState from "@/components/ui/LoadingState";
import EmptyState from "@/components/ui/EmptyState";

interface Booking {
  bookingID: number;
  bookingDate: string;
  bookingStartDate: string;
  bookingEndDate: string;
  bookingStatus: string;
  amount: number;
  vehicle: { vehicleType: string; vehicleNumber: string };
}

export default function MyBookingsPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getToken = () => localStorage.getItem("token");

  const fetchBookings = async () => {
    try {
      const token = getToken();
      if (!token) { router.push("/login"); return; }
      const response = await axios.get("http://localhost:8080/api/v1/customer/bookings/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBookings(response.data || []);
    } catch (err: any) {
      setError("Failed to load bookings");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, [router]); // eslint-disable-line react-hooks/exhaustive-deps

  const formatDate = (d: string) => {
    if (!d) return "—";
    return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <PageHeader label="History" title="My Bookings" subtitle="Track and manage your vehicle reservations" />

        <Card className="glass border border-white/10">
          <CardBody>
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-xl mb-4 text-sm">
                {error}
              </div>
            )}

            {isLoading ? (
              <LoadingState message="Loading your bookings..." />
            ) : bookings.length === 0 ? (
              <EmptyState
                icon={CalendarDays}
                title="No bookings yet"
                description="Your reservations will appear here once you book a vehicle"
                action={
                  <Button
                    onPress={() => router.push("/dashboard/vehicles")}
                    className="bg-gradient-accent text-white font-semibold"
                    radius="full"
                    size="sm">
                    Browse Vehicles
                  </Button>
                }
              />
            ) : (
              <Table
                aria-label="My bookings table"
                classNames={{
                  wrapper: "bg-transparent",
                  th: "bg-white/5 text-slate-400 font-semibold",
                  td: "text-slate-300",
                }}>
                <TableHeader>
                  <TableColumn>BOOKING ID</TableColumn>
                  <TableColumn>VEHICLE</TableColumn>
                  <TableColumn>START DATE</TableColumn>
                  <TableColumn>END DATE</TableColumn>
                  <TableColumn>AMOUNT</TableColumn>
                  <TableColumn>STATUS</TableColumn>
                </TableHeader>
                <TableBody>
                  {bookings.map((booking) => (
                    <TableRow key={booking.bookingID}>
                      <TableCell className="font-mono text-primary">#{booking.bookingID}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium text-white">{booking.vehicle?.vehicleType || "—"}</p>
                          <p className="text-xs text-slate-500">{booking.vehicle?.vehicleNumber || ""}</p>
                        </div>
                      </TableCell>
                      <TableCell>{formatDate(booking.bookingStartDate)}</TableCell>
                      <TableCell>{formatDate(booking.bookingEndDate)}</TableCell>
                      <TableCell className="text-white font-bold">${booking.amount}</TableCell>
                      <TableCell>
                        <StatusBadge status={booking.bookingStatus} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
