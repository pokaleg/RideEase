export type BookingStatus = "pending" | "confirmed" | "canceled";

export interface BookingRequest {
  //   user: string;
  vehicle: string; // Vehicle ID
  startDate: string;
  endDate: string;
  status?: BookingStatus;
}

export interface Booking {
  _id: string;
  user: string;
  vehicle: string;
  startDate: string;
  endDate: string;
  status: BookingStatus;
}

export interface BookingResponse {
  message: string;
  booking: Booking;
}

export interface BookingsResponse {
  message: string;
  bookings: Booking[];
}
