import { Building2, TrendingUp } from "lucide-react";
import { useHotel } from "../context/HotelContext";

export default function FloorVisualization() {
  const { state } = useHotel();
  const lastBookedRooms = state.lastBooking?.roomNumbers || [];

  const floors = [];
  for (let f = 10; f >= 1; f--) {
    const floorRooms = state.rooms.filter((r) => r.floor === f);
    floors.push({ floor: f, rooms: floorRooms });
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
      <div className="flex items-center gap-3 mb-4">
        <Building2 className="text-blue-600" size={28} />
        <h2 className="text-2xl font-bold text-gray-800">Hotel Layout</h2>
      </div>

      <div className="flex gap-2 mb-4 text-sm flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span>Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-400 rounded"></div>
          <span>Booked</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-400 rounded border-2 border-yellow-600"></div>
          <span>Just Booked</span>
        </div>
      </div>

      <div className="space-y-3">
        {floors.map(({ floor, rooms }) => (
          <div
            key={floor}
            className="border border-gray-300 rounded-lg p-3 bg-gray-50"
          >
            <div className="flex items-start gap-2">
              <div className="flex flex-col items-center min-w-[60px]">
                <TrendingUp className="text-gray-600 mb-1" size={20} />
                <span className="text-xs font-bold text-gray-700 bg-blue-100 px-2 py-1 rounded">
                  Floor {floor}
                </span>
              </div>

              <div className="flex-1 grid grid-cols-5 sm:grid-cols-7 md:grid-cols-10 gap-2">
                {rooms.map((room) => {
                  const isJustBooked = lastBookedRooms.includes(room.number);
                  return (
                    <div
                      key={room.id}
                      className={`
                        aspect-square flex items-center justify-center rounded text-xs font-semibold
                        transition-all duration-300
                        ${
                          isJustBooked
                            ? "bg-yellow-400 border-2 border-yellow-600 text-gray-800 shadow-lg scale-110"
                            : room.isBooked
                            ? "bg-gray-400 text-white"
                            : "bg-green-500 text-white hover:bg-green-600"
                        }
                      `}
                      title={`Room ${room.number} - ${
                        room.isBooked ? "Booked" : "Available"
                      }`}
                    >
                      {room.number}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-blue-50 rounded-lg text-sm text-gray-700">
        <strong>Stats:</strong> {state.rooms.filter((r) => !r.isBooked).length}{" "}
        available, {state.rooms.filter((r) => r.isBooked).length} booked
      </div>
    </div>
  );
}
