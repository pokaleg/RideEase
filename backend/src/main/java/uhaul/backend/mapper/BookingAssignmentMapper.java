package uhaul.backend.mapper;

import uhaul.backend.dto.BookingAssignmentDTO;
import uhaul.backend.model.BookingAssignment;
import uhaul.backend.model.Customer;
import uhaul.backend.model.Transaction;
import uhaul.backend.model.Vehicle;

public class BookingAssignmentMapper {
    public static BookingAssignment mapTo(BookingAssignmentDTO bookingAssignmentDTO, Transaction transaction,
            Vehicle vehicle, Customer customer) {
        BookingAssignment bookingAssignment = new BookingAssignment();
        bookingAssignment.setBookingID(bookingAssignmentDTO.getBookingID());
        bookingAssignment.setBookingDate(bookingAssignmentDTO.getBookingDate());
        bookingAssignment.setBookingStartDate(bookingAssignmentDTO.getBookingStartDate());
        bookingAssignment.setBookingEndDate(bookingAssignmentDTO.getBookingEndDate());
        bookingAssignment.setBookingTime(bookingAssignmentDTO.getBookingTime());
        bookingAssignment.setAmount(bookingAssignmentDTO.getAmount());
        bookingAssignment.setTransaction(transaction);
        bookingAssignment.setCustomer(customer);
        bookingAssignment.setVehicle(vehicle);

        bookingAssignment.setBookingStatus(bookingAssignmentDTO.getBookingStatus());
        return bookingAssignment;
    }
}