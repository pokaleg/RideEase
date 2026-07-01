"use client";

import { Card, CardBody, Button } from "@nextui-org/react";
import { Truck, Bus, Car } from "lucide-react";
import Link from "next/link";

const vehicleTypes = [
  {
    type: "Small",
    icon: Car,
    capacity: "Up to 1000 kg",
    description: "Perfect for small moves and deliveries",
    gradient: "from-primary/20 to-primary/5",
    iconColor: "text-primary",
  },
  {
    type: "Medium",
    icon: Truck,
    capacity: "Up to 2500 kg",
    description: "Ideal for apartment moves",
    gradient: "from-accent/20 to-accent/5",
    iconColor: "text-accent",
  },
  {
    type: "Large",
    icon: Bus,
    capacity: "Up to 4000 kg",
    description: "Best for house moves and large cargo",
    gradient: "from-emerald-500/20 to-emerald-500/5",
    iconColor: "text-emerald-400",
  },
];

export function VehicleTypes() {
  return (
    <div className="py-12">
      <div className="text-center mb-10">
        <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-2">Browse Options</p>
        <h2 className="text-3xl font-bold text-white mb-2">
          Find Your Perfect Vehicle
        </h2>
        <p className="text-slate-400">
          Choose from our range of reliable vehicles
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {vehicleTypes.map((vehicle) => {
          const Icon = vehicle.icon;
          return (
            <Card
              key={vehicle.type}
              isPressable
              as={Link}
              href={`/dashboard/vehicles?type=${vehicle.type.toLowerCase()}`}
              className={`glass hover:bg-white/10 hover:scale-[1.03] transition-all duration-300 border border-white/5 hover:border-primary/30`}>
              <CardBody className="flex flex-col items-center gap-4 p-8">
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${vehicle.gradient}`}>
                  <Icon className={`w-8 h-8 ${vehicle.iconColor}`} />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {vehicle.type}
                  </h3>
                  <p className="text-accent font-semibold text-sm mb-1">
                    {vehicle.capacity}
                  </p>
                  <p className="text-sm text-slate-400">{vehicle.description}</p>
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>

      <div className="text-center mt-10">
        <Button
          as={Link}
          href="/dashboard/vehicles"
          variant="bordered"
          className="border-primary/50 text-primary hover:bg-primary/10 font-semibold"
          radius="full"
          size="lg">
          View All Vehicles
        </Button>
      </div>
    </div>
  );
}
