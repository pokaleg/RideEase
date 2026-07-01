package uhaul.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import uhaul.backend.dto.VehicleDTO;
import uhaul.backend.model.Vehicle;
import uhaul.backend.service.VehicleService;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDate;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/admin/vehicles")
@CrossOrigin(origins = "http://localhost:3002")
public class VehicleManagementController {
    @Autowired
    private VehicleService vehicleService;

    @PostMapping("/add")
    ResponseEntity<Vehicle> add(@RequestBody VehicleDTO vehicleDTO) {
        Vehicle vehicle = vehicleService.add(vehicleDTO);
        if (vehicle == null) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(vehicle);
    }

    @GetMapping("/all")
    ResponseEntity<?> getAllVehicles() {
        return vehicleService.gellallVehicles();
    }

    @GetMapping("/")
    ResponseEntity<?> getAll(@RequestParam LocalDate from, @RequestParam LocalDate to) {
        System.out.println(from + " " + to);
        return vehicleService.getAllVehicles(from, to);
    }

    @GetMapping("/vehicle")
    ResponseEntity<Vehicle> getVehicle(@RequestParam String vehicleNumber) {
        Vehicle vehicle = vehicleService.getVehicleByNumber(vehicleNumber);
        if (vehicle == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        return ResponseEntity.status(HttpStatus.OK).body(vehicle);
    }

    @PostMapping("/upload")
    ResponseEntity<?> uploadImage(@RequestParam("file") MultipartFile file) {
        try {
            String uploadDir = System.getProperty("user.dir") + "/uploads/";
            Files.createDirectories(Paths.get(uploadDir));

            String ext = "";
            String original = file.getOriginalFilename();
            if (original != null && original.contains(".")) {
                ext = original.substring(original.lastIndexOf('.'));
            }
            String filename = UUID.randomUUID().toString() + ext;
            Path dest = Paths.get(uploadDir + filename);
            Files.copy(file.getInputStream(), dest, StandardCopyOption.REPLACE_EXISTING);

            String url = "http://localhost:8080/uploads/" + filename;
            return ResponseEntity.ok(Map.of("url", url));
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to upload image: " + e.getMessage()));
        }
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<Vehicle> updateVehicle(
            @PathVariable int id,
            @RequestBody VehicleDTO vehicleDTO) {

        Vehicle updatedVehicle = vehicleService.updateVehicleById(id, vehicleDTO);

        if (updatedVehicle == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        return ResponseEntity.ok(updatedVehicle);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteVehicle(@PathVariable int id) {
        boolean deleted = vehicleService.deleteVehicleById(id);

        if (!deleted) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Vehicle not found");
        }

        return ResponseEntity.ok("Vehicle deleted successfully");
    }

}
