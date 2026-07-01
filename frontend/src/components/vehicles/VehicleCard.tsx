"use client";

import { Vehicle } from "@/types/vehicle";
import { Card, CardBody, Button } from "@nextui-org/react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const vehicleImages = {
  Sedan: "/images/Sedan.jpg",
  Luxury: "/images/Luxury.jpg",
  Truck: "/images/Truck.jpg",
  "Large Truck": "/images/Truck.jpg",
  "Semi-truck": "/images/Semi-truck.jpg",
  Compact: "/images/Compact.jpg",
  SUV: "/images/Sedan.jpg",
} as const;

type AvailableVehicleTypes = keyof typeof vehicleImages;

interface VehicleCardProps {
  vehicle: Vehicle;
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  const router = useRouter();

  const getVehicleImage = (type: string) => {
    if (type in vehicleImages) {
      return vehicleImages[type as AvailableVehicleTypes];
    }
    return vehicleImages.Sedan;
  };

  return (
    <Card className="w-full glass border border-white/5 hover:border-primary/30 transition-all duration-300">
      <div className="relative w-full aspect-[16/9]">
        <Image
          src={getVehicleImage(vehicle.Vehicletype)}
          alt={`${vehicle.model} - ${vehicle.Vehicletype}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover rounded-t-xl"
          priority
          onError={(e) => {
            const img = e.target as HTMLImageElement;
            img.src = vehicleImages.Sedan;
          }}
        />
      </div>

      <CardBody className="p-4">
        <h3 className="text-xl font-bold text-white mb-2">{vehicle.model}</h3>

        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-slate-400">Type:</span>
            <span className="text-white">{vehicle.Vehicletype}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-400">Capacity:</span>
            <span className="text-white">{vehicle.capacity.toLocaleString()} kg</span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-400">Price:</span>
            <span className="text-white font-semibold">${vehicle.pricePerDay.toLocaleString()}/day</span>
          </div>

          {vehicle.licensePlate && (
            <div className="flex justify-between">
              <span className="text-slate-400">License:</span>
              <span className="text-white">{vehicle.licensePlate}</span>
            </div>
          )}

          <div className="mt-4">
            <Button
              className={
                vehicle.availability
                  ? "w-full bg-gradient-accent text-white font-semibold shadow-lg shadow-primary/20"
                  : "w-full bg-white/5 text-slate-500"
              }
              radius="full"
              disabled={!vehicle.availability}
              onClick={() => router.push(`/dashboard/vehicles/${vehicle._id}`)}>
              {vehicle.availability ? "View Details" : "Currently Unavailable"}
            </Button>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
