import { RefreshCw, Shuffle } from "lucide-react";
import { useHotel } from "../context/HotelContext";

export default function ControlButtons() {
  const { dispatch } = useHotel();

  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <button
        onClick={() => dispatch({ type: "RANDOM_OCCUPANCY" })}
        className="flex-1 min-w-[200px] px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition flex items-center justify-center gap-2"
      >
        <Shuffle size={20} /> Random Occupancy
      </button>
      <button
        onClick={() => dispatch({ type: "RESET_ALL" })}
        className="flex-1 min-w-[200px] px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center justify-center gap-2"
      >
        <RefreshCw size={20} /> Reset All
      </button>
    </div>
  );
}
