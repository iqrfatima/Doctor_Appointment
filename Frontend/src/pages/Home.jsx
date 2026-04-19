import DoctorProfile from "../components/DoctorProfile";
import BookingForm from "../components/BookingForm";
import Reviews from "../components/Reviews";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

// export default function Home() {
//   return (
//     <div className="bg-gray-100 min-h-screen">
//       <Navbar />
//       <Hero />
//       <DoctorProfile />
//       <BookingForm />
//       <Reviews />
//       <Footer />
//     </div>
//   );
// }

export default function Home() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <section id="hero">
        <Hero />
      </section>

      {/* <section id="doctor">
        <DoctorProfile />
      </section> */}

      <section id="booking">
        <BookingForm />
      </section>

      <section id="reviews">
        <Reviews />
      </section>

      <section id="footer">
        <Footer />
      </section>
    </div>
  );
}


