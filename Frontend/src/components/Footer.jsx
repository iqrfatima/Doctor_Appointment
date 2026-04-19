export default function Footer() {
  return (
    <div className="mt-10 bg-gray-800 text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* <p className="mb-4">📍 Clinic Location</p> */}

        <iframe
          className="w-full h-64 rounded"
          src="https://maps.google.com/maps?q=hyderabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
        ></iframe>

        <p className="text-center mt-4 text-sm">
          © 2025 Doctor Appointment System
        </p>
      </div>
    </div>
  );
}

