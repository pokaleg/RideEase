package uhaul.backend.factory;

import uhaul.backend.dto.BookingAssignmentDTO;
import uhaul.backend.model.BookingAssignment;

public class BookingAssignmentDTOFactory implements DTOFactory<BookingAssignmentDTO> {
    private static BookingAssignmentDTOFactory instance;

    private BookingAssignment bookingAssignment;

    private BookingAssignmentDTOFactory() {
    }

    public static synchronized BookingAssignmentDTOFactory getInstance() {
        if (instance == null) {
            instance = new BookingAssignmentDTOFactory();
        }
        return instance;
    }

    // mthod to set the booking assignment
    public void setBookingAssignment(BookingAssignment bookingAssignment) {
        this.bookingAssignment = bookingAssignment;
    }

    @Override
    public BookingAssignmentDTO create() {
        if (bookingAssignment == null) {
            throw new IllegalStateException("BookingAssignment must be set before calling create().");
        }
        return new BookingAssignmentDTO.Builder()
                .bookingID(bookingAssignment.getBookingID())
                .transactionID(bookingAssignment.getTransaction().getTransactionID())
                .bookingDate(bookingAssignment.getBookingDate())
                .bookingStartDate(bookingAssignment.getBookingStartDate())
                .bookingEndDate(bookingAssignment.getBookingEndDate())
                .bookingStatus(bookingAssignment.getBookingStatus())
                .bookingTime(bookingAssignment.getBookingTime())
                .userId(bookingAssignment.getCustomer().getUserID())
                .vehicleId(bookingAssignment.getVehicle().getVehicleID())
                .amount(bookingAssignment.getAmount())
                .build();
    }
}