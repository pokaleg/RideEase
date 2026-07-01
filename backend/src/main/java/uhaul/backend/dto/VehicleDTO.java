package uhaul.backend.dto;

import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;
import org.springframework.stereotype.Service;
import uhaul.backend.model.Vehicle;

public class VehicleDTO {

    private int vehicleID;

    @NotBlank
    private String vehicleType;

    @NotNull
    private String vehicleNumber;

    private Boolean vehicleAvailability = true;

    @Min(0)
    private double vehicleCapacity;

    @Min(0)
    private double rentalPrice;

    @NotBlank
    private String location;

    private String imageUrl;

    public VehicleDTO() {
    }

    private VehicleDTO(Builder builder) {
        this.vehicleID = builder.vehicleID;
        this.vehicleType = builder.vehicleType;
        this.vehicleNumber = builder.vehicleNumber;
        this.vehicleAvailability = builder.vehicleAvailability;
        this.vehicleCapacity = builder.vehicleCapacity;
        this.rentalPrice = builder.rentalPrice;
        this.location = builder.location;
        this.imageUrl = builder.imageUrl;
    }

    public static class Builder {
        private int vehicleID;
        private String vehicleType;
        private String vehicleNumber;
        private Boolean vehicleAvailability = true;
        private double vehicleCapacity;
        private double rentalPrice;
        private String location;
        private String imageUrl;

        public Builder vehicleID(int vehicleID) {
            this.vehicleID = vehicleID;
            return this;
        }

        public Builder vehicleType(String vehicleType) {
            this.vehicleType = vehicleType;
            return this;
        }

        public Builder vehicleNumber(String vehicleNumber) {
            this.vehicleNumber = vehicleNumber;
            return this;
        }

        public Builder vehicleAvailability(Boolean vehicleAvailability) {
            this.vehicleAvailability = vehicleAvailability;
            return this;
        }

        public Builder vehicleCapacity(double vehicleCapacity) {
            this.vehicleCapacity = vehicleCapacity;
            return this;
        }

        public Builder rentalPrice(double rentalPrice) {
            this.rentalPrice = rentalPrice;
            return this;
        }

        public Builder location(String location) {
            this.location = location;
            return this;
        }

        public Builder imageUrl(String imageUrl) {
            this.imageUrl = imageUrl;
            return this;
        }

        public VehicleDTO build() {
            return new VehicleDTO(this);
        }
    }

    // Getters
    public int getVehicleID() {
        return vehicleID;
    }

    public String getVehicleType() {
        return vehicleType;
    }

    public String getVehicleNumber() {
        return vehicleNumber;
    }

    public Boolean getVehicleAvailability() {
        return vehicleAvailability;
    }

    public double getVehicleCapacity() {
        return vehicleCapacity;
    }

    public double getRentalPrice() {
        return rentalPrice;
    }

    public String getLocation() {
        return location;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setVehicleID(int vehicleID) {
        this.vehicleID = vehicleID;
    }

    public void setVehicleType(String vehicleType) {
        this.vehicleType = vehicleType;
    }

    public void setVehicleNumber(String vehicleNumber) {
        this.vehicleNumber = vehicleNumber;
    }

    public void setVehicleAvailability(Boolean vehicleAvailability) {
        this.vehicleAvailability = vehicleAvailability;
    }

    public void setVehicleCapacity(double vehicleCapacity) {
        this.vehicleCapacity = vehicleCapacity;
    }

    public void setRentalPrice(double rentalPrice) {
        this.rentalPrice = rentalPrice;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }
}