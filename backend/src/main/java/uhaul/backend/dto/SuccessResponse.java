package uhaul.backend.dto;

public class SuccessResponse {
    private String message;
    private String role;

    public SuccessResponse(String message, String role) {
        this.message = message;
        this.role = role;
    }

    // Getter and setter
    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

}
