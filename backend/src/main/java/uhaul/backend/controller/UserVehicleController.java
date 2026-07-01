package uhaul.backend.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import uhaul.backend.model.Vehicle;
import uhaul.backend.repository.VehicleRepository;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/user/vehicle")
@CrossOrigin(origins = "http://localhost:3002")
public class UserVehicleController {

    private final VehicleRepository vehicleRepository;

    public UserVehicleController(VehicleRepository vehicleRepository) {
        this.vehicleRepository = vehicleRepository;
    }

    @GetMapping
    public ResponseEntity<?> getAllVehicles() {
        List<Vehicle> vehicles = vehicleRepository.findAll();

        Map<String, Object> response = new HashMap<>();
        response.put("vehicles", vehicles);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getVehicleById(@PathVariable Integer id) {
        Optional<Vehicle> vehicleOptional = vehicleRepository.findById(id);

        if (vehicleOptional.isEmpty()) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Vehicle not found");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }

        Map<String, Object> response = new HashMap<>();
        response.put("vehicle", vehicleOptional.get());

        return ResponseEntity.ok(response);
    }
}