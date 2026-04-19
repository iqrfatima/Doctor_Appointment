import doc from "../assets/doc.jpg";
import { FaUserMd, FaShieldAlt, FaCalendarCheck } from "react-icons/fa";
export default function Hero() {
  return (
    <section className="pt-28 bg-blue-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">    
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Your <span className="text-[#1089d3]">Trust</span> is Our <br />
            Greatest Incentive
          </h1>
          <section>
            {/* <div className="bg-white shadow-md p-6 max-w-4xl mx-auto mt-6 rounded-xl"> */}
            <h1 className="text-3xl font-bold text-[#1089d3]">Dr. Nishath Fathima</h1>
            <p className="text-gray-600 mt-2">BUMS, (General Physician)</p>
            <p className="mt-2 text-gray-700">
              10+ years experience | Mon – Sat | Clinic timings: 10 AM – 2 PM
            </p>
           
          </section>

          <p className="mt-4 text-gray-600">
            We care for your health. Our first priority is to provide
            quality healthcare consultation.
          </p>
        </div>

        
        <div className="flex justify-center">
          <img
            src= {doc}
            alt="Doctors"
            className="rounded-xl shadow-lg w-full max-w-md"
          />
        </div>
      </div>
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-2xl p-8 mt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

        {/* Trusted Doctors */}
          <div className="p-6 rounded-xl hover:shadow-xl transition duration-300">
            <FaUserMd className="text-4xl text-blue-500 mx-auto mb-4" />
            <h3 className="font-bold text-lg text-blue-500 mb-2">
              Trusted Doctors
            </h3>
            <p className="text-gray-600 text-sm">
              Our certified and experienced doctors provide safe and reliable
              healthcare services with compassion and care.
            </p>
          </div>

        {/* Secure Records */}
          <div className="p-6 rounded-xl hover:shadow-xl transition duration-300">
            <FaShieldAlt className="text-4xl text-blue-500 mx-auto mb-4" />
            <h3 className="font-bold text-lg text-blue-500 mb-2">
              Secure Records
            </h3>
            <p className="text-gray-600 text-sm">
              All patient data and appointment details are stored securely
              ensuring complete privacy and protection.
            </p>
          </div>

        {/* Easy Appointment */}
          <div className="p-6 rounded-xl hover:shadow-xl transition duration-300">
            <FaCalendarCheck className="text-4xl text-blue-500 mx-auto mb-4" />
            <h3 className="font-bold text-lg text-blue-500 mb-2">
              Easy Appointment
            </h3>
            <p className="text-gray-600 text-sm">
              Schedule, confirm, or cancel appointments with just a few clicks.
              Simple and hassle-free booking process.
            </p>
          </div>

          </div>
          </div>
    </section>
  );
}
