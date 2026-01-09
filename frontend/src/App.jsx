import { HotelProvider } from "./context/HotelContext";
import BookingForm from "./components/BookingForm";
import ControlButtons from "./components/ControlButtons";
import BookingInfo from "./components/BookingInfo";
import FloorVisualization from "./components/FloorVisualization";

function App() {
  return (
    <HotelProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <header className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
              🏨 Hotel Room Reservation System
            </h1>
            <p className="text-gray-600">
              97 rooms across 10 floors with optimal booking algorithm
            </p>
          </header>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 space-y-6">
              <BookingForm />
              <ControlButtons />
              <BookingInfo />
            </div>

            <div className="lg:col-span-2">
              <FloorVisualization />
            </div>
          </div>
        </div>
      </div>
    </HotelProvider>
  );
}

export default App;
