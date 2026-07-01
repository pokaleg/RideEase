package uhaul.backend.dto;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.function.DoubleToLongFunction;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Autowired;
import uhaul.backend.model.BookingAssignment;
import uhaul.backend.model.Customer;
import uhaul.backend.model.Transaction;
import uhaul.backend.model.Vehicle;
import uhaul.backend.repository.VehicleRepository;

public class BookingAssignmentDTO {

    private int bookingID;

    private int transactionID;

    @NotNull
    private LocalDate bookingDate;

    @NotNull
    private LocalDate bookingStartDate;

    @NotNull
    private LocalDate bookingEndDate;

    @NotNull
    private String bookingStatus;

    @NotNull
    private LocalTime bookingTime;

    private int userId;

    @NotNull
    private int vehicleId;

    @NotNull
    private Double amount;

    public BookingAssignmentDTO() {

    }

    private BookingAssignmentDTO(Builder builder) {
        this.bookingID = builder.bookingID;
        this.transactionID = builder.transactionID;
        this.bookingDate = builder.bookingDate;
        this.bookingStartDate = builder.bookingStartDate;
        this.bookingEndDate = builder.bookingEndDate;
        this.bookingStatus = builder.bookingStatus;
        this.bookingTime = builder.bookingTime;
        this.userId = builder.userId;
        this.vehicleId = builder.vehicleId;
        this.amount = builder.amount;
    }

    public static class Builder {
        private int bookingID;
        private int transactionID;
        private LocalDate bookingDate;
        private LocalDate bookingStartDate;
        private LocalDate bookingEndDate;
        private String bookingStatus;
        private LocalTime bookingTime;
        private int userId;
        private int vehicleId;
        private Double amount;

        public Builder bookingID(int bookingID) {
            this.bookingID = bookingID;
            return this;
        }

        public Builder transactionID(int transactionID) {
            this.transactionID = transactionID;
            return this;
        }

        public Builder bookingDate(LocalDate bookingDate) {
            this.bookingDate = bookingDate;
            return this;
        }

        public Builder bookingStartDate(LocalDate bookingStartDate) {
            this.bookingStartDate = bookingStartDate;
            return this;
        }

        public Builder bookingEndDate(LocalDate bookingEndDate) {
            this.bookingEndDate = bookingEndDate;
            return this;
        }

        public Builder bookingStatus(String bookingStatus) {
            this.bookingStatus = bookingStatus;
            return this;
        }

        public Builder bookingTime(LocalTime bookingTime) {
            this.bookingTime = bookingTime;
            return this;
        }

        public Builder userId(int userId) {
            this.userId = userId;
            return this;
        }

        public Builder vehicleId(int vehicleId) {
            this.vehicleId = vehicleId;
            return this;
        }

        public Builder amount(Double amount) {
            this.amount = amount;
            return this;
        }

        public BookingAssignmentDTO build() {
            return new BookingAssignmentDTO(this);
        }
    }

    @Override
    public String toString() {
        return "BookingAssignmentDTO{" +
                "bookingID=" + bookingID +
                ", transactionID=" + transactionID +
                ", bookingDate=" + bookingDate +
                ", bookingStartDate=" + bookingStartDate +
                ", bookingEndDate=" + bookingEndDate +
                ", bookingStatus='" + bookingStatus + '\'' +
                ", bookingTime=" + bookingTime +
                ", userId=" + userId +
                ", vehicleId=" + vehicleId +
                ", amount=" + amount +
                '}';
    }

    // Getters
    public int getBookingID() {
        return bookingID;
    }

    public int getTransactionID() {
        return transactionID;
    }

    public LocalDate getBookingDate() {
        return bookingDate;
    }

    public LocalDate getBookingStartDate() {
        return bookingStartDate;
    }

    public LocalDate getBookingEndDate() {
        return bookingEndDate;
    }

    public String getBookingStatus() {
        return bookingStatus;
    }

    public LocalTime getBookingTime() {
        return bookingTime;
    }

    public int getUserId() {
        return userId;
    }

    public int getVehicleId() {
        return vehicleId;
    }

    public Double getAmount() {
        return amount;
    }
}