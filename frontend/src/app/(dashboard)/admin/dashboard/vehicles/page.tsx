"use client";

import { useEffect, useState } from "react";
import {
  Button,
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
  Card,
  CardBody,
} from "@nextui-org/react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import StatusBadge from "@/components/ui/StatusBadge";
import PageHeader from "@/components/ui/PageHeader";
import LoadingState from "@/components/ui/LoadingState";
import EmptyState from "@/components/ui/EmptyState";
import { Car } from "lucide-react";

interface Vehicle {
  vehicleID: number;
  vehicleType: string;
  vehicleNumber: string;
  vehicleAvailability: boolean;
  vehicleCapacity: number;
  rentalPrice: number;
  location: string;
  imageUrl?: string;
}

export default function VehiclesPage() {
  const router = useRouter();
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const getToken = () => localStorage.getItem("token");

  const fetchVehicles = async () => {
    try {
      const token = getToken();
      if (!token) { router.push("/login"); return; }
      const response = await axios.get("http://localhost:8080/api/v1/admin/vehicles/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setVehicles(response.data);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load vehicles.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchVehicles(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleToggleAvailability = async (vehicle: Vehicle) => {
    setDeletingId(vehicle.vehicleID);
    try {
      const token = getToken();
      await axios.put(
        `http://localhost:8080/api/v1/admin/vehicles/update/${vehicle.vehicleID}`,
        { ...vehicle, vehicleAvailability: !vehicle.vehicleAvailability },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setVehicles((prev) =>
        prev.map((v) =>
          v.vehicleID === vehicle.vehicleID
            ? { ...v, vehicleAvailability: !v.vehicleAvailability }
            : v
        )
      );
    } catch {
      setError("Failed to update vehicle.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <PageHeader
        label="Manage"
        title="Vehicles"
        subtitle="Add, view, and manage fleet vehicles"
        action={
          <Button
            onPress={() => router.push("/admin/dashboard/vehicles/add")}
            className="bg-gradient-accent text-white font-semibold"
            radius="full"
            startContent={<Plus className="w-4 h-4" />}>
            Add Vehicle
          </Button>
        }
      />

      <Card className="glass border border-white/10">
        <CardBody>
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-xl mb-4 text-sm">
              {error}
            </div>
          )}

          {isLoading ? (
            <LoadingState message="Loading vehicles..." />
          ) : vehicles.length === 0 ? (
            <EmptyState
              icon={Car}
              title="No vehicles yet"
              description="Add your first vehicle to get started"
              action={
                <Button
                  onPress={() => router.push("/admin/dashboard/vehicles/add")}
                  className="bg-gradient-accent text-white font-semibold"
                  radius="full"
                  size="sm">
                  Add Vehicle
                </Button>
              }
            />
          ) : (
            <Table
              aria-label="Vehicles table"
              classNames={{
                wrapper: "bg-transparent",
                th: "bg-white/5 text-slate-400 font-semibold",
                td: "text-slate-300",
              }}>
              <TableHeader>
                <TableColumn>IMAGE</TableColumn>
                <TableColumn>ID</TableColumn>
                <TableColumn>Type</TableColumn>
                <TableColumn>Number</TableColumn>
                <TableColumn>Status</TableColumn>
                <TableColumn>Capacity</TableColumn>
                <TableColumn>Price/Day</TableColumn>
                <TableColumn>Location</TableColumn>
                <TableColumn>Actions</TableColumn>
              </TableHeader>
              <TableBody>
                {vehicles.map((vehicle) => (
                  <TableRow key={vehicle.vehicleID}>
                    <TableCell>
                      {vehicle.imageUrl ? (
                        <img
                          src={vehicle.imageUrl}
                          alt={vehicle.vehicleType}
                          className="w-14 h-10 object-cover rounded-lg border border-white/10"
                        />
                      ) : (
                        <div className="w-14 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                          <Car className="w-5 h-5 text-slate-600" />
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="font-mono text-primary">{vehicle.vehicleID}</TableCell>
                    <TableCell className="text-white font-medium">{vehicle.vehicleType}</TableCell>
                    <TableCell>{vehicle.vehicleNumber}</TableCell>
                    <TableCell>
                      <StatusBadge status={vehicle.vehicleAvailability ? "Available" : "Not Available"} />
                    </TableCell>
                    <TableCell>{vehicle.vehicleCapacity} kg</TableCell>
                    <TableCell className="text-white font-semibold">${vehicle.rentalPrice}</TableCell>
                    <TableCell>{vehicle.location}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="bordered"
                          className={
                            vehicle.vehicleAvailability
                              ? "border-red-500/30 text-red-400 hover:bg-red-500/10"
                              : "border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10"
                          }
                          radius="full"
                          isLoading={deletingId === vehicle.vehicleID}
                          onPress={() => handleToggleAvailability(vehicle)}>
                          {vehicle.vehicleAvailability ? "Disable" : "Enable"}
                        </Button>
                      </div>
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
