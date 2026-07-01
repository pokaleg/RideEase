package uhaul.backend.controller;

import uhaul.backend.factory.BookingAssignmentDTOFactory;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import uhaul.backend.dto.BookingAssignmentDTO;
import uhaul.backend.model.BookingAssignment;
import uhaul.backend.service.BookingService;
import uhaul.backend.service.VehicleService;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/customer/bookings")
public class BookingController {
    @Autowired
    private BookingService bookingService;

    @Autowired
    private VehicleService vehicleService;

    // Working
    @PostMapping("/")
    ResponseEntity<BookingAssignmentDTO> createBooking(@RequestBody @Valid BookingAssignmentDTO bookingAssignmentDTO) {
        System.out.println(bookingAssignmentDTO);
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        System.out.println("here");
        BookingAssignment bookingAssignment = bookingService.createBooking(bookingAssignmentDTO, userDetails);
        System.out.println(bookingAssignment);
        if (bookingAssignment == null) {
            System.out.println("bookingAssignment is null");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
        // Use the factory to create the BookingAssignmentDTO
        System.out.println("=======================");
        BookingAssignmentDTOFactory factory = BookingAssignmentDTOFactory.getInstance();
        factory.setBookingAssignment(bookingAssignment);
        BookingAssignmentDTO resultDTO = factory.create();
        System.out.println(bookingAssignmentDTO);

        return ResponseEntity.status(HttpStatus.CREATED).body(resultDTO);
    }

    // Get the bookings for a user
    // Working
    @GetMapping("/")
    ResponseEntity<List<BookingAssignment>> getUsersAllBookings() {
        System.out.println("This is the user id ");
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();

        return ResponseEntity.status(HttpStatus.OK).body(bookingService.getAvailableBooking(userDetails));
    }

    @GetMapping("/all")
    ResponseEntity<List<BookingAssignment>> getAllBookings() {
        return ResponseEntity.status(HttpStatus.OK).body(bookingService.getCurrentBookings());
    }

    @GetMapping("/allvehicles")
    ResponseEntity<?> getAllVehicles() {
        return vehicleService.gellallVehicles();
    }

    // Working
    @GetMapping("/booking")
    ResponseEntity<BookingAssignmentDTO> getBooking(@RequestParam Integer bookingId) {
        BookingAssignmentDTO bookingAssignmentDTO = bookingService.getBookingById(bookingId);
        if (bookingAssignmentDTO == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        return ResponseEntity.status(HttpStatus.OK).body(bookingAssignmentDTO);
    }

    @GetMapping("/search")
    ResponseEntity<?> getAll(@RequestParam LocalDate from, @RequestParam LocalDate to) {
        System.out.println(from + " " + to);
        return vehicleService.getAllVehicles(from, to);
    }

    // Requirements are yet to defined
    @PutMapping("/")
    ResponseEntity<?> updateBooking() {
        return ResponseEntity.ok().build();
    }

    @PutMapping("/admin/{bookingId}/status")
    public ResponseEntity<?> updateBookingStatus(
            @PathVariable Integer bookingId,
            @RequestBody java.util.Map<String, String> request) {

        String status = request.get("status");

        BookingAssignment updatedBooking = bookingService.updateBookingStatus(bookingId, status);

        if (updatedBooking == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Booking not found");
        }

        return ResponseEntity.ok(updatedBooking);
    }

    // Working
    // @PostMapping("/cancel")
    // ResponseEntity<String> cancelBooking(@RequestParam Integer bookingId) {
    // return
    // ResponseEntity.status(HttpStatus.ACCEPTED).body(bookingService.cancelBooking(bookingId));
    // }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<String> handleRuntimeException(RuntimeException ex) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(ex.getMessage());
    }
}
