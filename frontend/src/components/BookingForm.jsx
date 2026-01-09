import { useState } from "react";
import { Check } from "lucide-react";
import { useHotel } from "../context/HotelContext";
import {
  selectOptimalRooms,
  calculateTravelTime,
} from "../utils/roomAlgorithm";

export default function BookingForm() {
  const { state, dispatch } = useHotel();
  const [numRooms, setNumRooms] = useState("");
  const [error, setError] = useState("");

  const handleBook = () => {
    setError("");
    const num = parseInt(numRooms);
    if (!numRooms || isNaN(num) || num < 1 || num > 5) {
      setError("Please enter a valid number between 1-5 rooms");
      return;
    }

    const availableRooms = state.rooms.filter((r) => !r.isBooked);
    if (availableRooms.length < num) {
      setError(`Only ${availableRooms.length} rooms available`);
      return;
    }

    const selectedRooms = selectOptimalRooms(availableRooms, num);
    if (!selectedRooms) {
      setError("Unable to find optimal rooms");
      return;
    }

    const travelTime =
      selectedRooms.length > 1
        ? calculateTravelTime(
            selectedRooms[0],
            selectedRooms[selectedRooms.length - 1]
          )
        : 0;

    dispatch({
      type: "BOOK_ROOMS",
      payload: {
        roomNumbers: selectedRooms.map((r) => r.number),
        rooms: selectedRooms,
        travelTime,
        timestamp: new Date().toLocaleString(),
      },
    });

    setNumRooms("");
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Book Rooms</h2>
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
        <div className="flex-1 w-full">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Number of Rooms (1-5)
          </label>
          <input
            type="number"
            min="1"
            max="5"
            value={numRooms}
            onChange={(e) => setNumRooms(e.target.value)}
            placeholder="Enter 1-5"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <button
          onClick={handleBook}
          className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-2"
        >
          <Check size={20} /> Book Now
        </button>
      </div>
      {error && (
        <div className="mt-3 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}
    </div>
  );
}
