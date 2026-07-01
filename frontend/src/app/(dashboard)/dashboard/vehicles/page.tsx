"use client";

import { useEffect, useState } from "react";
import { Button, Card } from "@nextui-org/react";
import { Truck, Car } from "lucide-react";
import Link from "next/link";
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

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [selectedType, setSelectedType] = useState("All");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
 useEffect(() => {
  const fetchVehicles = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get("http://localhost:8080/user/vehicle", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      setVehicles(response.data.vehicles || []);
    } catch (err) {
      setError("Failed to load vehicles");
    } finally {
      setIsLoading(false);
    }
  };

  fetchVehicles();
}, []);
  const vehicleTypes = ["All", ...Array.from(new Set(vehicles.map((v) => v.vehicleType)))];

  const filteredVehicles = vehicles.filter((v) =>
    selectedType === "All" ? true : v.vehicleType === selectedType
  );

  const getVehicleIcon = (type: string) => {
    const t = type.toLowerCase();
    if (t.includes("truck") || t.includes("flatbed")) return <Truck className="w-8 h-8 text-emerald-400" />;
    return <Car className="w-8 h-8 text-primary" />;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-400">Loading vehicles...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto mb-12">
        <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-2">Browse</p>
        <h2 className="text-3xl font-bold text-white mb-2">Available Vehicles</h2>
        <p className="text-slate-400 mb-8">Choose from our range of reliable vehicles</p>

        <div className="flex flex-wrap gap-2 mb-8">
          {vehicleTypes.map((type) => (
            <Button
              key={type}
              variant={selectedType === type ? "solid" : "bordered"}
              className={
                selectedType === type
                  ? "bg-gradient-accent text-white font-semibold"
                  : "border-white/10 text-slate-400 hover:text-white hover:border-white/30"
              }
              radius="full"
              onPress={() => setSelectedType(type)}>
              {type}
            </Button>
          ))}
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-xl mb-4">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVehicles.map((vehicle) => (
            <Card key={vehicle.vehicleID} className="glass border border-white/5 hover:border-primary/30 transition-all duration-300 overflow-hidden">
              {/* Vehicle Image */}
              <div className="w-full h-40 bg-white/5 flex items-center justify-center overflow-hidden">
                {vehicle.imageUrl ? (
                  <img
                    src={vehicle.imageUrl}
                    alt={vehicle.vehicleType}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-slate-600">
                    {getVehicleIcon(vehicle.vehicleType)}
                    <span className="text-xs">No image</span>
                  </div>
                )}
              </div>
              <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div>
                  <h3 className="text-xl font-bold text-white">{vehicle.vehicleType}</h3>
                  <p className="text-slate-400 text-sm">Up to {vehicle.vehicleCapacity} kg · {vehicle.vehicleNumber}</p>
                </div>
              </div>
              <p className="text-slate-400 text-sm mb-4">{vehicle.description}</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-bold text-lg">
                    ${vehicle.rentalPrice}
                    <span className="text-sm text-slate-400 font-normal">/day</span>
                  </p>
                  <p className="text-xs text-slate-500">{vehicle.location}</p>
                </div>
                <Link href={`/dashboard/vehicles/${vehicle.vehicleID}`}>
                  <Button
                    className={
                      vehicle.vehicleAvailability
                        ? "bg-gradient-accent text-white font-semibold shadow-lg shadow-primary/20"
                        : "bg-white/5 text-slate-500"
                    }
                    radius="full"
                    isDisabled={!vehicle.vehicleAvailability}>
                    {vehicle.vehicleAvailability ? "Book Now" : "Unavailable"}
                  </Button>
                </Link>
              </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredVehicles.length === 0 && (
          <p className="text-center text-slate-400 mt-8">
            No vehicles available for the selected type.
          </p>
        )}
      </div>
    </div>
  );
}
