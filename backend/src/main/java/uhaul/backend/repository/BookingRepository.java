package uhaul.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.web.bind.annotation.RequestParam;
import uhaul.backend.model.BookingAssignment;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<BookingAssignment, Integer> {
    // Custom query to get booking of particular customer with booking id
    @Query("SELECT b FROM BookingAssignment b where b.customer.userID=:userID and b.bookingID=:bookingID")
    BookingAssignment findByCustomerAndBookingID(@Param("userID") Integer userId,
            @Param("bookingID") Integer bookingID);

    List<BookingAssignment> findByCustomer_UserID(Integer userID);

    // @Query("SELECT b.vehicle.vehicleID from BookingAssignment b where
    // b.bookingStartDate <= :endDate and b.bookingEndDate>= :startDate")
    // List<Integer> findAllByOverlappingDates(@Param("startDate")LocalDate
    // startDate, @Param("endDate")LocalDate endDate);

    List<BookingAssignment> findAllByBookingStartDateBeforeAndBookingEndDateAfter(@Param("startDate") LocalDate endDate,
            @Param("endDate") LocalDate startDate);
}
