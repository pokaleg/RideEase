export type VehicleType = string;

export interface Vehicle {
  _id: string;
  Vehicletype: VehicleType;
  model: string;
  pricePerDay: number;
  capacity: number;
  availability: boolean;
  licensePlate?: string;
  images?: string[];
  createdAt: string;
}
