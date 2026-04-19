
// import { useState } from "react";
// import axios from "axios";

// export default function BookingForm() {
//   const [form, setForm] = useState({
//     patientName: "",
//     patientEmail: "",
//     phone: "",
//     date: "",
//     timeSlot: ""
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault(); 

//     try {
//       await axios.post(
//         "http://localhost:8080/appointments/book",
//         form
//       );

//       alert("Appointment request sent to doctor!");

      
//       setForm({
//         patientName: "",
//         patientEmail: "",
//         phone: "",
//         date: "",
//         timeSlot: ""
//       });

//     } catch (error) {
//       alert("Failed to book appointment");
//     }
//   };

//   return (
//     <>
    
//     <section className="bg-white shadow-md p-6 max-w-4xl mx-auto mt-6 rounded-xl">
//       <h2 className="text-xl font-semibold mb-4">Book Appointment</h2>

//       <form
//         onSubmit={handleSubmit}
//         className="grid grid-cols-1 md:grid-cols-2 gap-4"
//       >
//         <input
//           name="patientName"
//           placeholder="Patient Name"
//           value={form.patientName}
//           onChange={handleChange}
//           className="border p-2 rounded"
//           required
//         />

//         <input
//           // name="patientEmail"
//           // placeholder="Email"
//           // value={form.patientEmail}
//           // onChange={handleChange}
//           // className="border p-2 rounded"
//           // required

         
//           type="email"
//           name="patientEmail"
//           placeholder="Email"
//           value={form.patientEmail}
//           onChange={handleChange}
//           className="border p-2 rounded"
//           required
//       />

       
//         <input
//           name="phone"
//           placeholder="Phone Number"
//           value={form.phone}
//           onChange={handleChange}
//           className="border p-2 rounded"
//           required
//         />

//         <input
//           type="date"
//           name="date"
//           value={form.date}
//           onChange={handleChange}
//           className="border p-2 rounded"
//           required
//         />

//         <select
//           name="timeSlot"
//           value={form.timeSlot}
//           onChange={handleChange}
//           className="border p-2 rounded"
//           required
//         >
//           <option value="">Select Slot</option>
//           <option value="10:00-10:30">10:00 – 10:30</option>
//           <option value="10:30-11:00">10:30 – 11:00</option>
//           <option value="11:00-11:30">11:00 – 11:30</option>
//           <option value="11:30-12:00">11:30-12:00</option>
//           <option value="12:00-12:30">12:00-12:30</option>
//           <option value="12:30-1:00">12:30-1:00</option>
//           <option value="1:00-1:30">1:00-1:30</option>
//           <option value="1:30-2:00">1:30-2:00</option>
//         </select>

//         <button
//           type="submit"
//           className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 col-span-full"
//         >
//           Book Appointment
//         </button>
//       </form>
//     </section>
//     </>
//   );
// }
import { useState } from "react";
import axios from "axios";

export default function BookingForm() {
  const [form, setForm] = useState({
    patientName: "",
    patientEmail: "",
    phone: "",
    date: "",
    timeSlot: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/appointments/book", form);
      alert("Appointment request sent to doctor!");

      setForm({
        patientName: "",
        patientEmail: "",
        phone: "",
        date: "",
        timeSlot: ""
      });
    } catch (error) {
      alert("Failed to book appointment");
    }
  };

  return (
    <div className="flex justify-center items-center max-h-screen bg-gray-100">
      
      {/* Container */}
      <div className="max-w-lg w-full bg-gradient-to-b from-white to-[#f4f7fb] rounded-[40px] p-6 border-[5px] border-white shadow-[0px_30px_30px_-20px_rgba(133,189,215,0.87)]">
        
        {/* Heading */}
        <div className="text-center font-extrabold text-3xl text-[#1089d3]">
          Book Appointment
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">

          <input
            name="patientName"
            placeholder="Patient Name"
            value={form.patientName}
            onChange={handleChange}
            required
            className="w-full bg-white px-5 py-3 mb-2 rounded-2xl shadow-[0px_10px_10px_-5px_#cff0ff] border-2 border-transparent focus:outline-none focus:border-[#12B1D1]"
          />

          <input
            type="email"
            name="patientEmail"
            placeholder="E-mail"
            value={form.patientEmail}
            onChange={handleChange}
            required
            className="w-full bg-white px-5 py-3 mb-2 rounded-2xl shadow-[0px_10px_10px_-5px_#cff0ff] border-2 border-transparent focus:outline-none focus:border-[#12B1D1]"
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
            className="w-full bg-white px-5 py-3 mb-2 rounded-2xl shadow-[0px_10px_10px_-5px_#cff0ff] border-2 border-transparent focus:outline-none focus:border-[#12B1D1]"
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            className="w-full bg-white px-5 py-3 mb-2 rounded-2xl shadow-[0px_10px_10px_-5px_#cff0ff] border-2 border-transparent focus:outline-none focus:border-[#12B1D1]"
          />

          <select
            name="timeSlot"
            value={form.timeSlot}
            onChange={handleChange}
            required
            className="w-full bg-white px-5 py-3 rounded-2xl shadow-[0px_10px_10px_-5px_#cff0ff] border-2 border-transparent focus:outline-none focus:border-[#12B1D1]"
          >
            <option value="">Select Slot</option>
            <option value="10:00-10:30">10:00 – 10:30</option>
            <option value="10:30-11:00">10:30 – 11:00</option>
            <option value="11:00-11:30">11:00 – 11:30</option>
            <option value="11:30-12:00">11:30 – 12:00</option>
            <option value="12:00-12:30">12:00 – 12:30</option>
            <option value="12:30-1:00">12:30 – 1:00</option>
            <option value="1:00-1:30">1:00 – 1:30</option>
            <option value="1:30-2:00">1:30 – 2:00</option>
          </select>

          {/* Button */}
          <button
            type="submit"
            className="w-full font-bold text-white py-3 rounded-2xl bg-gradient-to-r from-[#1089d3] to-[#12b1d1] shadow-[0px_20px_10px_-15px_rgba(133,189,215,0.87)] transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Book Appointment
          </button>
        </form>

        {/* Social Section */}
        {/* <div className="mt-6 text-center text-xs text-gray-400">
          Or Sign in with
        </div> */}

        {/*<div className="flex justify-center gap-4 mt-2">
          {["G", "A", "X"].map((item, i) => (
            <button
              key={i}
              className="w-10 h-10 rounded-full bg-gradient-to-r from-black to-gray-500 border-4 border-white shadow-md flex items-center justify-center text-white font-bold transition transform hover:scale-110 active:scale-90"
            >
              {item}
            </button>
          ))}
        </div> */}

        {/* Footer */}
        {/* <div className="text-center mt-4">
          <a href="#" className="text-xs text-blue-500">
            Learn user licence agreement
          </a>
        </div> */}
      </div>
    </div>
  );
}