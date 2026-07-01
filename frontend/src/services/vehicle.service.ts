import api from "@/lib/axios";
import { Vehicle } from "@/types/vehicle";

// Define the API response structure
interface VehicleResponse {
  message: string;
  vehicles: Vehicle[];
}

export const vehicleService = {
  async getAllVehicles(): Promise<Vehicle[]> {
    try {
      // Specify the response type as VehicleResponse
      const { data } = await api.get<VehicleResponse>("/user/vehicle");
      return data.vehicles; // Return just the vehicles array
    } catch (error) {
      throw error;
    }
  },

  async getAvailableVehicles(
    startDate: string,
    endDate: string
  ): Promise<Vehicle[]> {
    try {
      const { data } = await api.get<VehicleResponse>(
        `/user/vehicle/available/${startDate}/${endDate}`
      );
      return data.vehicles;
    } catch (error) {
      throw error;
    }
  },

  async getVehicleDetails(id: string): Promise<Vehicle> {
    try {
      const { data } = await api.get<{ message: string; vehicle: Vehicle }>(
        `/user/vehicle/${id}`
      );
      return data.vehicle;
    } catch (error) {
      throw error;
    }
  },

  async getVehicleById(id: string): Promise<Vehicle> {
    try {
      const response = await api.get(`/user/vehicle/${id}`);
      return response.data.vehicle;
    } catch (error) {
      throw error;
    }
  },
};
