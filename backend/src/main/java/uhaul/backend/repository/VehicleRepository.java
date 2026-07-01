package uhaul.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import uhaul.backend.model.Vehicle;

import java.util.List;

@Repository
public interface VehicleRepository extends JpaRepository<Vehicle, Integer> {
    Vehicle findVehiclesByVehicleNumber(String vehicleNumber);

    List<Vehicle> findAllByVehicleIDIsNotIn(List<Integer> vehicleIDs);
}
