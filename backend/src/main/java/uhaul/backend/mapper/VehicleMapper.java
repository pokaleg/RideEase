package uhaul.backend.mapper;

import uhaul.backend.dto.VehicleDTO;
import uhaul.backend.model.Vehicle;

public class VehicleMapper {

    public static Vehicle mapTo(VehicleDTO vehicleDTO) {
        Vehicle vehicle = new Vehicle();
        vehicle.setVehicleID(vehicleDTO.getVehicleID());
        vehicle.setVehicleNumber(vehicleDTO.getVehicleNumber());
        vehicle.setVehicleType(vehicleDTO.getVehicleType());
        vehicle.setVehicleAvailability(vehicleDTO.getVehicleAvailability());
        vehicle.setVehicleCapacity(vehicleDTO.getVehicleCapacity());
        vehicle.setRentalPrice(vehicleDTO.getRentalPrice());
        vehicle.setLocation(vehicleDTO.getLocation());
        vehicle.setImageUrl(vehicleDTO.getImageUrl());
        return vehicle;
    }
}