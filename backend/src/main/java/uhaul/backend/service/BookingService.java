package uhaul.backend.service;

import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import uhaul.backend.dto.BookingAssignmentDTO;
import uhaul.backend.factory.BookingAssignmentDTOFactory;
import uhaul.backend.mapper.BookingAssignmentMapper;
import uhaul.backend.model.BookingAssignment;
import uhaul.backend.model.Customer;
import uhaul.backend.model.Transaction;
import uhaul.backend.model.Vehicle;
import uhaul.backend.repository.BookingRepository;
import uhaul.backend.repository.CustomerRepository;
import uhaul.backend.repository.TransactionRepository;
import uhaul.backend.repository.VehicleRepository;

import java.io.PrintStream;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Service
@Transactional
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    @Autowired
    private TransactionRepository transactionRepository;

    // While creating the booking first check the user and vehicle in db. then
    // create a transaction and set it to pending. and then create a booking
    @Transactional
    public BookingAssignment createBooking(BookingAssignmentDTO bookingAssignmentDTO, UserDetails userDetails) {
        Customer customer = customerRepository.findByEmailID(userDetails.getUsername()).orElse(null);
        Vehicle vehicle = vehicleRepository.findById(bookingAssignmentDTO.getVehicleId()).orElse(null);

        if (customer == null || vehicle == null) {
            System.out.println("Customer or Vehicle not found");
            return null;
        }

        System.out.println(customer);
        System.out.println(vehicle);
        Transaction transaction = new Transaction();
        transaction.setTransactionStatus("PENDING");
        transaction.setAmount(bookingAssignmentDTO.getAmount());
        transaction.setTransactionTime(LocalTime.now());
        transaction.setTransactionDate(LocalDate.now());
        transaction.setTransactionType("Credit card");

        transactionRepository.save(transaction);
        System.out.println(transaction);

        BookingAssignment bookingAssignment;

        bookingAssignment = BookingAssignmentMapper.mapTo(bookingAssignmentDTO, transaction, vehicle, customer);

        bookingAssignment.setBookingStatus("Not Confirmed");
        if (bookingAssignment == null) {
            System.out.println("Booking assignment is null");
        }
        System.out.println(bookingAssignment);
        transaction.setBookingAssignment(bookingAssignment);

        try {
            bookingRepository.save(bookingAssignment);
        } catch (Exception e) {
            throw new RuntimeException("Error saving booking", e);
        }
        return bookingAssignment;
    }

    // While cancelling the booking, retrieve the booking with bookingID, set the
    // booking status to cancel, set the transaction status to refund in progress

    // Requirement is still yet to define
    private BookingAssignment editBooking(BookingAssignment bookingAssignment) {
        bookingRepository.save(bookingAssignment);
        return bookingAssignment;
    }

    // Only accessible by admin
    public List<BookingAssignment> getAvailableBooking(UserDetails userDetails) {
        try {
            Customer customer = customerRepository.findByEmailID(userDetails.getUsername()).orElse(null);
            System.out.println("Fetching the user: " + customer);
            if (customer == null) {
                throw new RuntimeException("Error getting the user details");
            }
            return bookingRepository.findByCustomer_UserID(customer.getUserID());
        } catch (DataAccessException e) {
            throw new RuntimeException("Error getting available booking", e);
        }

    }

    public List<BookingAssignment> getCurrentBookings() {
        return bookingRepository.findAll();
    }

    // Accessible by both admin and customer
    public BookingAssignmentDTO getBookingById(Integer bookingID) {
        BookingAssignment bookingAssignment = bookingRepository.findById(bookingID).orElse(null);
        if (bookingAssignment == null) {
            return null;
        }
        // Use the factory to create the DTO
        BookingAssignmentDTOFactory factory = BookingAssignmentDTOFactory.getInstance();
        factory.setBookingAssignment(bookingAssignment);

        return factory.create();
    }

    public BookingAssignment updateBookingStatus(Integer bookingId, String status) {
        BookingAssignment bookingAssignment = bookingRepository.findById(bookingId).orElse(null);

        if (bookingAssignment == null) {
            return null;
        }

        bookingAssignment.setBookingStatus(status);

        Transaction transaction = bookingAssignment.getTransaction();

        if (transaction != null) {
            if ("Confirmed".equalsIgnoreCase(status)) {
                transaction.setTransactionStatus("SUCCESS");
            } else if ("Cancelled".equalsIgnoreCase(status)) {
                transaction.setTransactionStatus("CANCELLED");
            } else {
                transaction.setTransactionStatus("PENDING");
            }

            transactionRepository.save(transaction);
        }

        return bookingRepository.save(bookingAssignment);
    }
}
