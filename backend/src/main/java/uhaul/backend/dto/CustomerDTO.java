package uhaul.backend.dto;

import jakarta.validation.constraints.*;

public class CustomerDTO {
    private int userID;

    @NotBlank
    @Size(max = 50)
    private String name;

    @NotBlank(message = "Email is mandatory")
    @Email(message = "Email should be valid")
    private String emailID;

    @NotBlank(message = "Password is mandatory")
    private String password;

    @NotBlank(message = "Driving license ID is required")
    private String drivingLicenseID;

    private String token;

    public CustomerDTO() {
    }

    private CustomerDTO(Builder builder) {
        this.userID = builder.userID;
        this.name = builder.name;
        this.emailID = builder.emailID;
        this.password = builder.password;
        this.drivingLicenseID = builder.drivingLicenseID;
        this.token = builder.token;
    }

    public static class Builder {
        private int userID;
        private String name;
        private String emailID;
        private String password;
        private String drivingLicenseID;
        private String token;

        public Builder userID(int userID) {
            this.userID = userID;
            return this;
        }

        public Builder name(String name) {
            this.name = name;
            return this;
        }

        public Builder emailID(String emailID) {
            this.emailID = emailID;
            return this;
        }

        public Builder password(String password) {
            this.password = password;
            return this;
        }

        public Builder drivingLicenseID(String drivingLicenseID) {
            this.drivingLicenseID = drivingLicenseID;
            return this;
        }

        public Builder token(String token) {
            this.token = token;
            return this;
        }

        public CustomerDTO build() {
            return new CustomerDTO(this);
        }
    }

    // Getters
    public int getUserID() {
        return userID;
    }

    public String getName() {
        return name;
    }

    public String getEmailID() {
        return emailID;
    }

    public String getPassword() {
        return password;
    }

    public String getDrivingLicenseID() {
        return drivingLicenseID;
    }

    public String getToken() {
        return token;
    }

    // Setter

    public void setUserID(int userID) {
        this.userID = userID;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setEmailID(String emailID) {
        this.emailID = emailID;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public void setDrivingLicenseID(String drivingLicenseID) {
        this.drivingLicenseID = drivingLicenseID;
    }

    public void setToken(String token) {
        this.token = token;
    }
}