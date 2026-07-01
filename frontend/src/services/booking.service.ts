import api from "@/lib/axios";
import { Booking, BookingRequest, BookingResponse } from "@/types/booking";

export const bookingService = {
  async createBooking(data: BookingRequest): Promise<Booking> {
    try {
      // Format dates to match backend expectation (YYYY-MM-DD)
      const formattedData = {
        // user: data.user,
        vehicle: data.vehicle,
        startDate: new Date(data.startDate).toISOString(),
        endDate: new Date(data.endDate).toISOString(),
        status: data.status || "pending",
      };

      const response = await api.post<BookingResponse>(
        "/user/booking",
        formattedData
      );
      return response.data.booking;
    } catch (error) {
      throw error;
    }
  },

  async getUserBookings(): Promise<Booking[]> {
    try {
      const response = await api.get<{ message: string; bookings: Booking[] }>(
        "/user/booking"
      );
      return response.data.bookings;
    } catch (error) {
      throw error;
    }
  },

  async cancelBooking(id: string): Promise<Booking> {
    try {
      const response = await api.put<BookingResponse>(
        `/user/booking/cancel/${id}`
      );
      return response.data.booking;
    } catch (error) {
      throw error;
    }
  },
};
