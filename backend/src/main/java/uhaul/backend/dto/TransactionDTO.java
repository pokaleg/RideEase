package uhaul.backend.dto;

import java.time.LocalDate;
import java.time.LocalTime;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.time.LocalTime;

public class TransactionDTO {

    private int transactionID;

    @NotNull
    private String transactionStatus;

    @NotBlank
    private String transactionType;

    @NotNull
    private LocalDate transactionDate;

    @NotNull
    private LocalTime transactionTime;

    private Double amount;

    private TransactionDTO(Builder builder) {
        this.transactionID = builder.transactionID;
        this.transactionStatus = builder.transactionStatus;
        this.transactionType = builder.transactionType;
        this.transactionDate = builder.transactionDate;
        this.transactionTime = builder.transactionTime;
        this.amount = builder.amount;
    }

    public static class Builder {
        private int transactionID;
        private String transactionStatus;
        private String transactionType;
        private LocalDate transactionDate;
        private LocalTime transactionTime;
        private Double amount;

        public Builder transactionID(int transactionID) {
            this.transactionID = transactionID;
            return this;
        }

        public Builder transactionStatus(String transactionStatus) {
            this.transactionStatus = transactionStatus;
            return this;
        }

        public Builder transactionType(String transactionType) {
            this.transactionType = transactionType;
            return this;
        }

        public Builder transactionDate(LocalDate transactionDate) {
            this.transactionDate = transactionDate;
            return this;
        }

        public Builder transactionTime(LocalTime transactionTime) {
            this.transactionTime = transactionTime;
            return this;
        }

        public Builder amount(Double amount) {
            this.amount = amount;
            return this;
        }

        public TransactionDTO build() {
            return new TransactionDTO(this);
        }
    }

    // Getters
    public int getTransactionID() {
        return transactionID;
    }

    public String getTransactionStatus() {
        return transactionStatus;
    }

    public String getTransactionType() {
        return transactionType;
    }

    public LocalDate getTransactionDate() {
        return transactionDate;
    }

    public LocalTime getTransactionTime() {
        return transactionTime;
    }

    public Double getAmount() {
        return amount;
    }
}
