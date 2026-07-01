package uhaul.backend.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.util.List;
import java.util.Set;

@Entity
public class Vehicle {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int vehicleID;

    @NotBlank(message = "Vehicle type is required")
    private String vehicleType;

    @NotNull(message = "Vehicle availability status is required")
    private Boolean vehicleAvailability;

    @Min(value = 0, message = "Vehicle capacity must be a positive number")
    private double vehicleCapacity;

    @Min(value = 0, message = "Rental price must be a positive number")
    private double rentalPrice;

    @NotBlank(message = "Location is required")
    private String location;

    @OneToMany(mappedBy = "vehicle")
    @JsonIgnore
    private Set<BookingAssignment> bookingAssignments;

    @Column(unique = true)
    private String vehicleNumber;

    private String imageUrl;

    // Getters and setters
    public int getVehicleID() {
        return vehicleID;
    }

    public void setVehicleID(int vehicleID) {
        this.vehicleID = vehicleID;
    }

    public String getVehicleType() {
        return vehicleType;
    }

    public void setVehicleType(String vehicleType) {
        this.vehicleType = vehicleType;
    }

    public Boolean getVehicleAvailability() {
        return vehicleAvailability;
    }

    public void setVehicleAvailability(Boolean vehicleAvailability) {
        this.vehicleAvailability = vehicleAvailability;
    }

    public double getVehicleCapacity() {
        return vehicleCapacity;
    }

    public void setVehicleCapacity(double vehicleCapacity) {
        this.vehicleCapacity = vehicleCapacity;
    }

    public double getRentalPrice() {
        return rentalPrice;
    }

    public void setRentalPrice(double rentalPrice) {
        this.rentalPrice = rentalPrice;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getVehicleNumber() {
        return vehicleNumber;
    }

    public void setVehicleNumber(String vehicleNumber) {
        this.vehicleNumber = vehicleNumber;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }
}