import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import BookingForm from "./components/BookingForm";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/bookingform" element={<BookingForm/>} />
      <Route path="/about" element={<div>About Page</div>} />
      <Route path="/contact" element={<div>Contact Page</div>} />
      <Route path="/specialist" element={<div>Specialist Page</div>} />
      <Route path="/login" element={<div>Login Page</div>} />
    </Routes>
  );
}

