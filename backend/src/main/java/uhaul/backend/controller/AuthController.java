package uhaul.backend.controller;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import uhaul.backend.dto.CustomerDTO;
import uhaul.backend.dto.ErrorResponse;
import uhaul.backend.dto.LoginDTO;
import uhaul.backend.dto.SuccessResponse;
import uhaul.backend.model.Customer;
import uhaul.backend.service.UserDetailsServiceImpl;
import uhaul.backend.utils.JwtUtils;

import java.util.zip.DataFormatException;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserDetailsServiceImpl userDetailsService;

    @Autowired
    private JwtUtils jwtUtils;

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody CustomerDTO customerDTO) {
        try {
            customerDTO = userDetailsService.register(customerDTO);
        } catch (Exception e) {

            ErrorResponse errorResponse = new ErrorResponse(e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errorResponse);
        }
        return ResponseEntity.ok().body(customerDTO);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginDTO loginDTO) {
        System.out.println("Attempting login for: " + loginDTO.getEmailID());
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(loginDTO.getEmailID(), loginDTO.getPassword()));
            System.out.println(authentication + " Authenticated");
            // Extract role from authentication (assuming Customer is returned as the
            // principal)
            Customer customer = (Customer) authentication.getPrincipal();
            String role = customer.getRole();
            System.out.println(role + " Role extracted");
            // Generate JWT token
            String token = "";
            try {
                token = jwtUtils.generateToken(loginDTO.getEmailID(), role, customer.getName());
            } catch (Exception e) {
                System.out.println("Failed to generate token");
                e.printStackTrace();
                ErrorResponse errorResponse = new ErrorResponse(e.getMessage());
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errorResponse);
            }
            System.out.println(token + " Generated token");
            return ResponseEntity.ok().body(new SuccessResponse(token, role.equals("customer") ? "user" : "admin"));
        } catch (Exception e) {

            return ResponseEntity.badRequest().body(new ErrorResponse("Login failed: " + e.getMessage()));
        }
    }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<?> handleRuntimeException(RuntimeException ex) {
        ErrorResponse errorResponse = new ErrorResponse(ex.getMessage());
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
    }

    @ExceptionHandler(DataFormatException.class)
    public ResponseEntity<?> handleDataFormatException(DataFormatException ex) {
        ErrorResponse errorResponse = new ErrorResponse(ex.getMessage());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errorResponse);
    }
}