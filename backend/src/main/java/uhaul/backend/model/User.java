package uhaul.backend.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import org.hibernate.validator.constraints.UniqueElements;

import java.time.LocalDate;

//This is the base class for JPA entities like Customer and Admin.
//This annotation in springboot states that this is base class for JPA entities and this class itself is not a entity
@MappedSuperclass
public abstract class User {

    // This annotation defines userID as primary key of DB
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int userID;

    @NotBlank(message = "Name is required")
    @Size(max = 50, message = "Name cannot exceed 50 characters")
    private String name;

    @NotBlank(message = "Email ID is required")
    @Email(message = "Email ID is not valid")
    @Column(unique = true, nullable = false)
    private String emailID;

    @NotBlank(message = "Password is required")
    private String password;

    @NotBlank(message = "Driving license ID is required")
    private String drivingLicenseID;

    private String token;

    // Getters and Setters
    public void setUserID(int userID) {
        this.userID = userID;
    }

    public @NotBlank(message = "Name is required") @Size(max = 50, message = "Name cannot exceed 50 characters") String getName() {
        return name;
    }

    public void setName(
            @NotBlank(message = "Name is required") @Size(max = 50, message = "Name cannot exceed 50 characters") String name) {
        this.name = name;
    }

    public int getUserID() {
        return userID;
    }

    public String getDrivingLicenseID() {
        return drivingLicenseID;
    }

    public void setDrivingLicenseID(String drivingLicenseID) {
        this.drivingLicenseID = drivingLicenseID;
    }

    public String getEmailID() {
        return emailID;
    }

    public void setEmailID(String emailID) {
        this.emailID = emailID;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password; // Set the password
    }
}
