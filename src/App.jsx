import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

import { BookingProvider } from "./context/BookingContext";
import BookingDrawer from "./components/BookingDrawer";

function App() {
  return (
    <div className="overflow-x-hidden">
      <BrowserRouter>
        <BookingProvider>
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>

          <BookingDrawer />
        </BookingProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
