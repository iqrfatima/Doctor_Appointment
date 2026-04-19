// import { useState } from "react";

// export default function Navbar() {
//   const [open, setOpen] = useState(false);

//   return (
//     <nav className="bg-white shadow-md fixed w-full z-50">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
//         {/* Logo */}
//         <div className="flex items-center gap-2">
//           <span className="text-xl font-bold text-blue-600">WeCare</span>
//         </div>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
//           <li className="hover:text-blue-600 cursor-pointer">Home</li>
//           <li className="hover:text-blue-600 cursor-pointer">Articles</li>
//           <li className="hover:text-blue-600 cursor-pointer">About Us</li>
//           <li className="hover:text-blue-600 cursor-pointer">Contact</li>
//           <li className="hover:text-blue-600 cursor-pointer">Specialist</li>
//         </ul>

    
//         {/* Mobile Menu Button */}
//         <button
//           onClick={() => setOpen(!open)}
//           className="md:hidden text-2xl"
//         >
//           ☰
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {open && (
//         <div className="md:hidden bg-white shadow-md">
//           <ul className="flex flex-col gap-4 p-6 text-gray-700">
//             <li>Home</li>
//             <li>Articles</li>
//             <li>About Us</li>
//             <li>Contact</li>
//             <li>Specialist</li>
//             {/* <button className="bg-blue-600 text-white py-2 rounded-lg">
//               Log in
//             </button> */}
//           </ul>
//         </div>
//       )}
//     </nav>
//   );
// }

// import { useState } from "react";
// import { NavLink } from "react-router-dom";


//  const navLinks = [
//   { name: "Home", path: "/" },
//   { name: "Booking Form", path: "/bookingform" },
//   { name: "About Us", path: "/about" },
//   { name: "Contact", path: "/contact" },
//   { name: "Specialist", path: "/specialist" }
// ];

// export default function Navbar() {
//   const [open, setOpen] = useState(false);

//   return (
//     <nav className="fixed top-0 w-full bg-white shadow-sm z-50">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
//         {/* Logo */}
//         <div className="text-xl font-bold text-blue-600">
//           WeCare
//         </div>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex gap-8">
//           {navLinks.map((link) => (
//             <li key={link.name}>
//               <NavLink
//                 to={link.path}
//                 className={({ isActive }) =>
//                   `font-medium ${
//                     isActive
//                       ? "text-blue-600"
//                       : "text-gray-700 hover:text-blue-600"
//                   }`
//                 }
//               >
//                 {link.name}
//               </NavLink>
//             </li>
//           ))}
//         </ul>

//         {/* Login */}
//         <NavLink
//           to="/login"
//           className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
//         >
//           Log in
//         </NavLink>

//         {/* Mobile Menu Button */}
//         <button
//           onClick={() => setOpen(!open)}
//           className="md:hidden text-2xl"
//         >
//           ☰
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {open && (
//         <div className="md:hidden bg-white border-t">
//           <ul className="flex flex-col gap-4 px-6 py-4">
//             {navLinks.map((link) => (
//               <NavLink
//                 key={link.name}
//                 to={link.path}
//                 onClick={() => setOpen(false)}
//                 className="text-gray-700 font-medium hover:text-blue-600"
//               >
//                 {link.name}
//               </NavLink>
//             ))}

//             <NavLink
//               to="/login"
//               className="bg-blue-600 text-white py-2 rounded-lg text-center"
//             >
//               Log in
//             </NavLink>
//           </ul>
//         </div>
//       )}
//     </nav>
//   );
// }

import { useState } from "react";

const navLinks = [
  { name: "Home", id: "hero" },
  // { name: "Doctor", id: "doctor" },
  { name: "Appointment", id: "booking" },
  { name: "Reviews", id: "reviews" },
  { name: "Contact", id: "footer" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth"
    });
    setOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-white shadow z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-4xl font-bold text-blue-600 bg-gradient-to-r from-[#1089d3] to-[#12b1d1] bg-clip-text text-transparent">WeCare</h1>

        {/* Desktop */}
        <ul className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <li
              key={link.name}
              onClick={() => scrollToSection(link.id)}
              className="cursor-pointer text-gray-700 hover:text-[#1089d3]"
            >
              {link.name}
            </li>
          ))}
        </ul>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile */}
      {open && (
        <div className="md:hidden bg-white shadow">
          <ul className="flex flex-col gap-4 p-6">
            {navLinks.map((link) => (
              <li
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                className="cursor-pointer"
              >
                {link.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
