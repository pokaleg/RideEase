"use client";

import { useState } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
} from "@nextui-org/react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function BookingModal({ isOpen, onClose, vehicle }: any) {
  const router = useRouter();
  const [dates, setDates] = useState({ startDate: "", endDate: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const calculateTotalDays = () => {
    if (!dates.startDate || !dates.endDate) return 0;
    const diff = new Date(dates.endDate).getTime() - new Date(dates.startDate).getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 0;
  };

  const calculateTotalAmount = () => calculateTotalDays() * (vehicle?.price || 0);

  const handleBooking = async () => {
    if (!dates.startDate || !dates.endDate) {
      setError("Please select start and end dates");
      return;
    }
    if (calculateTotalDays() <= 0) {
      setError("End date must be after start date");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      const today = new Date().toISOString().split("T")[0];
      const now = new Date().toTimeString().split(" ")[0];
      await axios.post(
        "http://localhost:8080/api/v1/customer/bookings/",
        {
          vehicleId: vehicle.id,
          bookingDate: today,
          bookingStartDate: dates.startDate,
          bookingEndDate: dates.endDate,
          bookingStatus: "Pending",
          bookingTime: now,
          amount: calculateTotalAmount(),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onClose();
      router.push("/dashboard/bookings");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create booking. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      radius="lg"
      classNames={{ base: "glass-strong border border-white/10" }}>
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1">
          <h2 className="text-xl font-bold text-white">Book {vehicle?.type} Vehicle</h2>
          <p className="text-sm text-slate-400">
            {vehicle?.vehicleNumber} · {vehicle?.location}
          </p>
        </ModalHeader>
        <ModalBody>
          <div className="flex flex-col gap-4">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-xl text-sm">
                {error}
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <Input
                type="date"
                label="Start Date"
                value={dates.startDate}
                onChange={(e) => setDates((prev) => ({ ...prev, startDate: e.target.value }))}
                min={new Date().toISOString().split("T")[0]}
                classNames={{
                  label: "text-slate-400",
                  input: "text-white",
                  inputWrapper: "bg-white/5 border border-white/10",
                }}
              />
              <Input
                type="date"
                label="End Date"
                value={dates.endDate}
                onChange={(e) => setDates((prev) => ({ ...prev, endDate: e.target.value }))}
                min={dates.startDate || new Date().toISOString().split("T")[0]}
                classNames={{
                  label: "text-slate-400",
                  input: "text-white",
                  inputWrapper: "bg-white/5 border border-white/10",
                }}
              />
            </div>

            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
              <h3 className="font-bold text-white mb-3">Booking Summary</h3>
              <div className="flex justify-between mb-2 text-slate-300">
                <span>Daily Rate:</span>
                <span className="text-white">${vehicle?.price}</span>
              </div>
              <div className="flex justify-between mb-2 text-slate-300">
                <span>Number of Days:</span>
                <span className="text-white">{calculateTotalDays()}</span>
              </div>
              <div className="flex justify-between font-bold pt-2 border-t border-white/10">
                <span className="text-white">Total Amount:</span>
                <span className="text-gradient">${calculateTotalAmount()}</span>
              </div>
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button variant="light" onPress={onClose} className="text-slate-400">
            Cancel
          </Button>
          <Button
            onPress={handleBooking}
            isLoading={isLoading}
            className="bg-gradient-accent text-white font-semibold shadow-lg shadow-primary/20"
            radius="full">
            Confirm Booking
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
