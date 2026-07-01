"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardBody, Button, Divider } from "@nextui-org/react";
import BookingModal from "../../../../../components/BookingModal";
import { Truck, MapPin, Package, DollarSign, ArrowLeft } from "lucide-react";
import axios from "axios";

interface Vehicle {
  vehicleID: number;
  vehicleType: string;
  vehicleNumber: string;
  vehicleAvailability: boolean;
  vehicleCapacity: number;
  rentalPrice: number;
  location: string;
  description: string;
  imageUrl?: string;
}

interface PageProps {
  params: { id: string };
}

export default function VehicleDetailsPage({ params }: PageProps) {
  const router = useRouter();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

useEffect(() => {
  const fetchVehicle = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        `http://localhost:8080/user/vehicle/${params.id}`,
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
      );

      setVehicle(response.data.vehicle);
    } catch (err) {
      setError("Vehicle not found");
    } finally {
      setIsLoading(false);
    }
  };

  fetchVehicle();
}, [params.id]);

  if (isLoading) {
    return (
      <div className="min-h-screen p-6 flex items-center justify-center">
        <p className="text-slate-400">Loading...</p>
      </div>
    );
  }

  if (error || !vehicle) {
    return (
      <div className="min-h-screen p-6 flex flex-col items-center justify-center">
        <p className="text-slate-400 mb-4">{error || "Vehicle not found"}</p>
        <Button
          className="bg-gradient-accent text-white font-semibold"
          radius="full"
          onPress={() => router.push("/dashboard/vehicles")}>
          Back to Vehicles
        </Button>
      </div>
    );
  }

  // Map to the shape BookingModal expects
  const vehicleForModal = {
    id: vehicle.vehicleID,
    type: vehicle.vehicleType,
    vehicleNumber: vehicle.vehicleNumber,
    capacity: vehicle.vehicleCapacity,
    price: vehicle.rentalPrice,
    location: vehicle.location,
    description: vehicle.description,
    availability: vehicle.vehicleAvailability,
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <Button
          variant="light"
          className="mb-6 text-slate-400 hover:text-white"
          onPress={() => router.back()}
          startContent={<ArrowLeft className="w-4 h-4" />}>
          Back
        </Button>

        <Card className="glass border border-white/10 overflow-hidden">
          {/* Vehicle Image */}
          <div className="w-full h-64 bg-white/5 flex items-center justify-center overflow-hidden">
            {vehicle.imageUrl ? (
              <img
                src={vehicle.imageUrl}
                alt={vehicle.vehicleType}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center gap-3 text-slate-600">
                <Truck className="w-16 h-16" />
                <span className="text-sm">No image available</span>
              </div>
            )}
          </div>
          <CardBody className="gap-8 p-8">
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-2xl bg-primary/10">
                <Truck className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">{vehicle.vehicleType}</h1>
                <p className="text-slate-400">Vehicle Number: {vehicle.vehicleNumber}</p>
              </div>
            </div>

            <Divider className="bg-white/10" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5">
                <Package className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">Capacity</p>
                  <p className="text-white font-semibold">Up to {vehicle.vehicleCapacity} kg</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5">
                <DollarSign className="w-5 h-5 text-emerald-400" />
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">Daily Rate</p>
                  <p className="text-white font-semibold">${vehicle.rentalPrice}/day</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5">
                <MapPin className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">Location</p>
                  <p className="text-white font-semibold">{vehicle.location}</p>
                </div>
              </div>
            </div>

            <Divider className="bg-white/10" />

            <div>
              <h2 className="text-lg font-bold text-white mb-2">Description</h2>
              <p className="text-slate-400">{vehicle.description}</p>
            </div>

            <div className="flex justify-center">
              <Button
                size="lg"
                className={
                  vehicle.vehicleAvailability
                    ? "w-full max-w-md bg-gradient-accent text-white font-bold shadow-lg shadow-primary/25"
                    : "w-full max-w-md bg-white/5 text-slate-500"
                }
                radius="full"
                onPress={() => setIsModalOpen(true)}
                isDisabled={!vehicle.vehicleAvailability}>
                {vehicle.vehicleAvailability ? "Book This Vehicle" : "Currently Unavailable"}
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>

      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        vehicle={vehicleForModal}
      />
    </div>
  );
}
