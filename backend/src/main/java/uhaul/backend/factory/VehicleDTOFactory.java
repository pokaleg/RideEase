package uhaul.backend.factory;

import uhaul.backend.dto.VehicleDTO;
import uhaul.backend.model.Vehicle;

public class VehicleDTOFactory implements DTOFactory<VehicleDTO> {
    private static VehicleDTOFactory instance;
    private Vehicle vehicle;

    private VehicleDTOFactory() {
    }

    public static synchronized VehicleDTOFactory getInstance() {
        if (instance == null) {
            instance = new VehicleDTOFactory();
        }
        return instance;
    }

    // method to initialize the vehicle
    public void setVehicle(Vehicle vehicle) {
        this.vehicle = vehicle;
    }

    @Override
    public VehicleDTO create() {
        if (vehicle == null) {
            throw new IllegalStateException("Vehicle must be set before creating VehicleDTO.");
        }
        return new VehicleDTO.Builder()
                .vehicleID(vehicle.getVehicleID())
                .vehicleType(vehicle.getVehicleType())
                .vehicleNumber(vehicle.getVehicleNumber())
                .vehicleAvailability(vehicle.getVehicleAvailability())
                .vehicleCapacity(vehicle.getVehicleCapacity())
                .rentalPrice(vehicle.getRentalPrice())
                .location(vehicle.getLocation())
                .build();
    }
}