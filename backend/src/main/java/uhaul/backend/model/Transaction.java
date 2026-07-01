package uhaul.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.Set;

@Entity
public class Transaction {

    // Make this a primary key
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int transactionID;

    @NotNull(message = "Transaction status is required")
    private String transactionStatus;

    @NotBlank(message = "Transaction type is required")
    private String transactionType;

    @NotNull(message = "Transaction date is required")
    private LocalDate transactionDate;

    @NotNull(message = "Transaction time is required")
    private LocalTime transactionTime;

    @OneToOne(mappedBy = "transaction")
    @JsonIgnore
    private BookingAssignment bookingAssignment;

    private Double amount;

    public int getTransactionID() {
        return transactionID;
    }

    public void setTransactionID(int transactionID) {
        this.transactionID = transactionID;
    }

    public @NotNull(message = "Transaction status is required") String getTransactionStatus() {
        return transactionStatus;
    }

    public void setTransactionStatus(@NotNull(message = "Transaction status is required") String transactionStatus) {
        this.transactionStatus = transactionStatus;
    }

    public @NotBlank(message = "Transaction type is required") String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(@NotBlank(message = "Transaction type is required") String transactionType) {
        this.transactionType = transactionType;
    }

    public @NotNull(message = "Transaction date is required") LocalDate getTransactionDate() {
        return transactionDate;
    }

    public void setTransactionDate(@NotNull(message = "Transaction date is required") LocalDate transactionDate) {
        this.transactionDate = transactionDate;
    }

    public @NotNull(message = "Transaction time is required") LocalTime getTransactionTime() {
        return transactionTime;
    }

    public void setTransactionTime(@NotNull(message = "Transaction time is required") LocalTime transactionTime) {
        this.transactionTime = transactionTime;
    }

    public BookingAssignment getBookingAssignment() {
        return bookingAssignment;
    }

    public void setBookingAssignment(BookingAssignment bookingAssignment) {
        this.bookingAssignment = bookingAssignment;
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }
}
