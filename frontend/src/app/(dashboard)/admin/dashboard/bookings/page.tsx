"use client";

import { useEffect, useState } from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
  Card,
  CardBody,
  Button,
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
  customer: { name: string; emailID: string };
  vehicle: { vehicleType: string; vehicleNumber: string };
}

export default function BookingsPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const getToken = () => localStorage.getItem("token");

  const fetchBookings = async () => {
    try {
      const token = getToken();
      if (!token) { router.push("/login"); return; }
      const response = await axios.get("http://localhost:8080/api/v1/customer/bookings/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBookings(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load bookings");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleUpdateStatus = async (bookingID: number, status: "Confirmed" | "Cancelled") => {
    setUpdatingId(bookingID);
    try {
      const token = getToken();
      await axios.put(
        `http://localhost:8080/api/v1/customer/bookings/admin/${bookingID}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setBookings((prev) =>
        prev.map((b) => (b.bookingID === bookingID ? { ...b, bookingStatus: status } : b))
      );
    } catch {
      setError("Failed to update booking status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (d: string) => d ? new Date(d).toLocaleDateString() : "—";

  return (
    <div className="max-w-7xl mx-auto">
      <PageHeader label="Manage" title="Bookings" subtitle="View and manage all customer bookings" />

      <Card className="glass border border-white/10">
        <CardBody>
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-xl mb-4 text-sm">
              {error}
            </div>
          )}

          {isLoading ? (
            <LoadingState message="Loading bookings..." />
          ) : bookings.length === 0 ? (
            <EmptyState icon={CalendarDays} title="No bookings yet" description="Bookings will appear here once customers start reserving vehicles" />
          ) : (
            <Table
              aria-label="Bookings table"
              classNames={{
                wrapper: "bg-transparent",
                th: "bg-white/5 text-slate-400 font-semibold",
                td: "text-slate-300",
              }}>
              <TableHeader>
                <TableColumn>ID</TableColumn>
                <TableColumn>Customer</TableColumn>
                <TableColumn>Vehicle</TableColumn>
                <TableColumn>Start Date</TableColumn>
                <TableColumn>End Date</TableColumn>
                <TableColumn>Status</TableColumn>
                <TableColumn>Amount</TableColumn>
                <TableColumn>Actions</TableColumn>
              </TableHeader>
              <TableBody>
                {bookings.map((booking) => (
                  <TableRow key={booking.bookingID}>
                    <TableCell className="font-mono text-primary">#{booking.bookingID}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-white">{booking.customer?.name}</p>
                        <p className="text-xs text-slate-500">{booking.customer?.emailID}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-white">{booking.vehicle?.vehicleType}</p>
                        <p className="text-xs text-slate-500">{booking.vehicle?.vehicleNumber}</p>
                      </div>
                    </TableCell>
                    <TableCell>{formatDate(booking.bookingStartDate)}</TableCell>
                    <TableCell>{formatDate(booking.bookingEndDate)}</TableCell>
                    <TableCell>
                      <StatusBadge status={booking.bookingStatus} />
                    </TableCell>
                    <TableCell className="text-white font-semibold">${booking.amount}</TableCell>
                    <TableCell>
                      {booking.bookingStatus !== "Confirmed" && booking.bookingStatus !== "Cancelled" && (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="bordered"
                            className="border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10"
                            radius="full"
                            isLoading={updatingId === booking.bookingID}
                            onPress={() => handleUpdateStatus(booking.bookingID, "Confirmed")}>
                            Confirm
                          </Button>
                          <Button
                            size="sm"
                            variant="bordered"
                            className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                            radius="full"
                            isLoading={updatingId === booking.bookingID}
                            onPress={() => handleUpdateStatus(booking.bookingID, "Cancelled")}>
                            Cancel
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
