package uhaul.backend.service;

import jakarta.transaction.Transactional;
import jakarta.validation.ConstraintViolationException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import uhaul.backend.dto.VehicleDTO;
import uhaul.backend.mapper.VehicleMapper;
import uhaul.backend.model.BookingAssignment;
import uhaul.backend.model.Vehicle;
import uhaul.backend.repository.BookingRepository;
import uhaul.backend.repository.VehicleRepository;

import java.beans.VetoableChangeListener;
import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@Transactional
public class VehicleService {
    @Autowired
    private VehicleRepository vehicleRepository;
    @Autowired
    private BookingRepository bookingRepository;

    public Vehicle add(VehicleDTO vehicleDTO) {
        Vehicle vehicle;
        try {
            // DTO to model conversion
            vehicle = VehicleMapper.mapTo(vehicleDTO);
            // Check if vehicle is already there in db or not
            Vehicle isvehicle = vehicleRepository.findVehiclesByVehicleNumber(vehicle.getVehicleNumber());
            if (isvehicle != null) {
                throw new DataIntegrityViolationException("Vehicle already exists");
            }
            vehicleRepository.save(vehicle);
        } catch (ConstraintViolationException e) {
            throw new RuntimeException("Error while adding vehicle", e);
        }
        return vehicle;
    }

    // While removing the vehicle check if vehicle is present and then delete it
    public Vehicle removeVehiclebyNumber(String vehicleNumber) {
        Vehicle vehicle;
        try {
            vehicle = vehicleRepository.findVehiclesByVehicleNumber(vehicleNumber);
        } catch (Exception e) {
            throw new RuntimeException("Error while finding the vehicle to remove ", e);
        }
        try {
            vehicleRepository.delete(vehicle);
        } catch (Exception e) {
            throw new RuntimeException("Error while removing vehicle", e);
        }
        return vehicle;
    }

    public Vehicle getVehicleByNumber(String vehicleNumber) {
        Vehicle vehicle;
        try {
            vehicle = vehicleRepository.findVehiclesByVehicleNumber(vehicleNumber);

        } catch (Exception e) {
            throw new RuntimeException("Error while finding the vehicle " + vehicleNumber + " to remove ", e);
        }
        return vehicle;
    }

    // Yet to implement
    public ResponseEntity<Vehicle> editVehicle(Vehicle _vehicle) {
        if (_vehicle == null) {
            return ResponseEntity.badRequest().build();
        }
        Vehicle vehicle = vehicleRepository.findVehiclesByVehicleNumber(_vehicle.getVehicleNumber());
        if (vehicle == null) {
            return ResponseEntity.notFound().build();
        }

        vehicle.setVehicleNumber(_vehicle.getVehicleNumber());
        vehicle.setVehicleAvailability(_vehicle.getVehicleAvailability());
        vehicle.setVehicleCapacity(_vehicle.getVehicleCapacity());
        vehicle.setVehicleType(_vehicle.getVehicleType());
        vehicle.setRentalPrice(_vehicle.getRentalPrice());
        vehicle.setLocation(_vehicle.getLocation());

        vehicleRepository.save(vehicle);
        return ResponseEntity.ok(vehicle);
    }

    public Vehicle updateVehicle(VehicleDTO vehicleDTO) {
        Vehicle vehicle;
        try {
            vehicle = vehicleRepository.findVehiclesByVehicleNumber(vehicleDTO.getVehicleNumber());
        } catch (Exception e) {
            throw new RuntimeException("Error while finding the vehicle to update ", e);
        }
        if (vehicle == null) {
            return null;
        }
        try {
            vehicle.setVehicleAvailability(vehicleDTO.getVehicleAvailability());
            vehicle.setVehicleCapacity(vehicleDTO.getVehicleCapacity());
            vehicle.setVehicleType(vehicleDTO.getVehicleType());
            vehicle.setRentalPrice(vehicleDTO.getRentalPrice());
            vehicle.setLocation(vehicleDTO.getLocation());
            vehicleRepository.save(vehicle);
        } catch (Exception e) {
            throw new RuntimeException("Error while updating vehicle", e);
        }
        return vehicle;
    }

    public ResponseEntity<List<Vehicle>> gellallVehicles() {
        return ResponseEntity.ok(vehicleRepository.findAll());
    }

    // Yet to complete implementation
    public ResponseEntity<List<Vehicle>> getAllVehicles(LocalDate startDate, LocalDate endDate) {
        List<BookingAssignment> overlappingBookings = bookingRepository
                .findAllByBookingStartDateBeforeAndBookingEndDateAfter(endDate, startDate);
        Set<Integer> vehicleIds = overlappingBookings.stream().parallel().map(
                booking -> booking.getVehicle().getVehicleID()).collect(Collectors.toSet());
        System.out.println(overlappingBookings);
        if (overlappingBookings.isEmpty()) {
            return ResponseEntity.ok(vehicleRepository.findAll());
        }
        System.out.println(vehicleIds);
        List<Vehicle> vehicles = vehicleRepository.findAllByVehicleIDIsNotIn(vehicleIds.stream().toList());
        System.out.println(vehicles);
        return ResponseEntity.ok(vehicles);
    }

    public Vehicle updateVehicleById(int id, VehicleDTO vehicleDTO) {
        Vehicle vehicle = vehicleRepository.findById(id).orElse(null);

        if (vehicle == null) {
            return null;
        }

        vehicle.setVehicleType(vehicleDTO.getVehicleType());
        vehicle.setVehicleNumber(vehicleDTO.getVehicleNumber());
        vehicle.setVehicleAvailability(vehicleDTO.getVehicleAvailability());
        vehicle.setVehicleCapacity(vehicleDTO.getVehicleCapacity());
        vehicle.setRentalPrice(vehicleDTO.getRentalPrice());
        vehicle.setLocation(vehicleDTO.getLocation());
        vehicle.setImageUrl(vehicleDTO.getImageUrl());

        return vehicleRepository.save(vehicle);
    }

    public boolean deleteVehicleById(int id) {
        Vehicle vehicle = vehicleRepository.findById(id).orElse(null);

        if (vehicle == null) {
            return false;
        }

        vehicleRepository.delete(vehicle);
        return true;
    }
}
