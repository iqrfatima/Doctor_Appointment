// import { useState, useEffect } from "react";
// import axios from "axios";

// export default function Reviews() {
//   const [name, setName] = useState("");
//   const [review, setReview] = useState("");
//   const [reviews, setReviews] = useState([]);

//   const loadReviews = async () => {
//     try {
//       const res = await axios.get("http://localhost:8080/reviews");
//       setReviews(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     loadReviews();
//   }, []);

//   const submitReview = async () => {
//     if (!name || !review) return alert("Fill all fields");

//     await axios.post("http://localhost:8080/reviews", {
//       name,
//       review,
//     });

//     setName("");
//     setReview("");
//     loadReviews();
//   };

//   return (
//     <section id="reviews" className="w-full bg-gray-100 py-10 px-4">
//       <div className="max-w-md mx-auto bg-white rounded-2xl shadow-md p-6">
//         <h2 className="text-xl font-semibold mb-4 text-center">
//           Write a Review
//         </h2>

//         <div className="space-y-4">
//           <input
//             type="text"
//             placeholder="Your Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="w-full border rounded-lg px-4 py-2"
//           />

//           <textarea
//             placeholder="Write your review..."
//             value={review}
//             onChange={(e) => setReview(e.target.value)}
//             rows={4}
//             className=" w-full border rounded-lg px-4 py-2 resize-none text-wrap"
//           />

//           <button
//             onClick={submitReview}
//             className="w-full bg-blue-600 text-white py-2 rounded-lg"
//           >
//             Submit Review
//           </button>
//         </div>

//         {/* DISPLAY REVIEWS */}
//         <div className="mt-6 space-y-3">
//           {reviews.map((r) => (
//             <div key={r.id} className="border p-3 rounded-lg">
//               <h4 className="font-semibold">{r.name}</h4>
//               <p className="mx-auto text-wrap text-gray-600">{r.review}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

import { useState, useEffect } from "react";
import axios from "axios";

export default function Reviews() {
  const [name, setName] = useState("");
  const [review, setReview] = useState("");
  const [reviews, setReviews] = useState([]);

  const loadReviews = async () => {
    try {
      const res = await axios.get("http://localhost:8080/reviews");
      setReviews(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const submitReview = async () => {
    if (!name || !review) return alert("Fill all fields");

    await axios.post("http://localhost:8080/reviews", {
      name,
      review,
    });

    setName("");
    setReview("");
    loadReviews();
  };

  return (
    <section className="flex justify-center items-center max-h-screen bg-gray-100 px-4">
      
      {/* Main Card */}
      <div className="max-w-lg w-full bg-gradient-to-b from-white to-[#f4f7fb] rounded-[40px] p-6 border-[5px] border-white shadow-[0px_30px_30px_-20px_rgba(133,189,215,0.87)]">
        
        {/* Heading */}
        <h2 className="text-center font-extrabold text-2xl text-[#1089d3]">
          Write a Review
        </h2>

        {/* Form */}
        <div className="mt-5 space-y-4">

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-white px-5 py-3 rounded-2xl shadow-[0px_10px_10px_-5px_#cff0ff] border-2 border-transparent focus:outline-none focus:border-[#12B1D1]"
          />

          <textarea
            placeholder="Write your review..."
            value={review}
            onChange={(e) => setReview(e.target.value)}
            rows={4}
            className="w-full bg-white px-5 py-3 rounded-2xl shadow-[0px_10px_10px_-5px_#cff0ff] border-2 border-transparent focus:outline-none focus:border-[#12B1D1] resize-none"
          />

          {/* Button */}
          <button
            onClick={submitReview}
            className="w-full font-bold text-white py-3 rounded-2xl bg-gradient-to-r from-[#1089d3] to-[#12b1d1] shadow-[0px_20px_10px_-15px_rgba(133,189,215,0.87)] transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Submit Review
          </button>
        </div>

        {/* Reviews List */}
        <div className="mt-6 space-y-4 max-h-60 overflow-y-auto pr-1">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="bg-white rounded-2xl p-4 shadow-[0px_10px_10px_-5px_#cff0ff]"
            >
              <h4 className="font-semibold text-[#1089d3]">{r.name}</h4>
              <p className="text-gray-600 text-sm mt-1 break-words">
                {r.review}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-4">
          <span className="text-xs text-gray-400">
            Your feedback helps us improve 💙
          </span>
        </div>
      </div>
    </section>
  );
}