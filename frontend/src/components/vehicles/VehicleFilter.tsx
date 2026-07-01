"use client";
 
import { Button } from "@nextui-org/react";
import { VehicleType } from "@/types/vehicle";
 
interface VehicleFilterProps {
  selectedType: VehicleType | "all";
  onTypeChange: (type: VehicleType | "all") => void;
}
 
export function VehicleFilter({
  selectedType,
  onTypeChange,
}: VehicleFilterProps) {
  return (
    <div className="flex gap-2 mb-6">
      {[
        { label: "All", value: "all" },
        { label: "Small", value: "small" },
        { label: "Medium", value: "medium" },
        { label: "Large", value: "large" },
      ].map((type) => (
        <Button
          key={type.value}
          variant={selectedType === type.value ? "solid" : "bordered"}
          color={selectedType === type.value ? "primary" : "default"}
          className={
            selectedType === type.value
              ? "bg-primary text-white"
              : "bg-white text-black hover:bg-gray-100"
          }
          onPress={() => onTypeChange(type.value as VehicleType | "all")}>
          {type.label}
        </Button>
      ))}
    </div>
  );
}