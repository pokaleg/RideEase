package uhaul.backend.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class UserDTO {
    private int userID;

    @NotNull(message = "Username is required")
    @Size(min = 3, max = 50)
    private String userName;

    @NotNull(message = "Date of birth is required")
    private LocalDate dateOfBirth;

    @NotBlank
    @Size(max = 50)
    private String firstName;

    @NotBlank
    @Size(max = 50)
    private String lastName;

    @Min(18)
    private int age;

    @NotBlank(message = "Email is mandatory")
    @Email(message = "Email should be valid")
    private String emailID;

    private String token;

}
