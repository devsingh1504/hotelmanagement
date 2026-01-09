import { createContext, useContext, useReducer } from "react";

const HotelContext = createContext();

function generateInitialRooms() {
  const rooms = [];
  // Floors 1-9: 10 rooms each
  for (let floor = 1; floor <= 9; floor++) {
    for (let room = 1; room <= 10; room++) {
      rooms.push({
        id: `${floor}0${room}`,
        number: floor * 100 + room,
        floor: floor,
        position: room,
        isBooked: false,
      });
    }
  }
  // Floor 10: 7 rooms
  for (let room = 1; room <= 7; room++) {
    rooms.push({
      id: `100${room}`,
      number: 1000 + room,
      floor: 10,
      position: room,
      isBooked: false,
    });
  }
  return rooms;
}

const initialState = {
  rooms: generateInitialRooms(),
  bookings: [],
  lastBooking: null,
};

function hotelReducer(state, action) {
  switch (action.type) {
    case "BOOK_ROOMS":
      return {
        ...state,
        rooms: state.rooms.map((room) =>
          action.payload.roomNumbers.includes(room.number)
            ? { ...room, isBooked: true }
            : room
        ),
        lastBooking: action.payload,
        bookings: [...state.bookings, action.payload],
      };
    case "RESET_ALL":
      return {
        ...initialState,
        rooms: generateInitialRooms(),
      };
    case "RANDOM_OCCUPANCY":
      return {
        ...state,
        rooms: state.rooms.map((room) => ({
          ...room,
          isBooked: Math.random() > 0.6,
        })),
      };
    default:
      return state;
  }
}

export function HotelProvider({ children }) {
  const [state, dispatch] = useReducer(hotelReducer, initialState);
  return (
    <HotelContext.Provider value={{ state, dispatch }}>
      {children}
    </HotelContext.Provider>
  );
}

export function useHotel() {
  const context = useContext(HotelContext);
  if (!context) {
    throw new Error("useHotel must be used within HotelProvider");
  }
  return context;
}
