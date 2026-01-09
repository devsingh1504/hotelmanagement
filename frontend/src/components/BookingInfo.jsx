import { useHotel } from "../context/HotelContext";

export default function BookingInfo() {
  const { state } = useHotel();
  const { lastBooking } = state;

  if (!lastBooking) return null;

  return (
    <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6 mb-6">
      <h3 className="text-xl font-bold text-green-800 mb-3">
        ✅ Booking Confirmed!
      </h3>
      <div className="space-y-2 text-gray-700">
        <p>
          <strong>Rooms Booked:</strong> {lastBooking.roomNumbers.join(", ")}
        </p>
        <p>
          <strong>Total Travel Time:</strong> {lastBooking.travelTime} minutes
        </p>
        <p>
          <strong>Floors:</strong>{" "}
          {[...new Set(lastBooking.rooms.map((r) => r.floor))].join(", ")}
        </p>
        <p className="text-sm text-gray-600">{lastBooking.timestamp}</p>
      </div>
    </div>
  );
}
