import { useEffect } from "react";
import Seo from "../components/Seo";

function Contact() {
  return (
    <div
      className="min-h-screen bg-cover bg-center page-enter"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&fm=jpg&q=80&w=3000')"
      }}
    >
      <Seo
        title="Contact TravelGO | Booking Support & Emergency Help"
        description="Contact TravelGO for booking support, travel assistance, and emergency travel help. Reach our team via WhatsApp or phone anytime."
        keywords="contact travel website, bike trip booking support, travel help, tour enquiry, adventure ride contact"
      />
      <div className="min-h-screen bg-black/45 flex items-center justify-center pt-20">
        <div className="max-w-2xl w-full mx-auto py-10 sm:py-12 px-4 section-enter">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">Contact Us</h1>
        <p className="text-white/90 mb-6 text-sm md:text-base">
          24/7 travel support available for urgent booking help, emergency assistance, and live location sharing.
        </p>
        <div className="mb-8 rounded-3xl border border-white/20 bg-white/10 p-6 text-white shadow-xl">
          <p className="mb-2 text-sm text-gray-300">Immediate support via WhatsApp</p>
          <a
            href="https://wa.me/917833854173"
            target="_blank"
            rel="noreferrer"
            className="text-orange-300 text-lg font-semibold underline"
          >
            +91 78338 54173
          </a>
          <p className="mt-4 text-gray-300">
            Share your live location directly and get instant help for road-side issues, bookings, or travel emergencies.
          </p>
        </div>
        <form className="bg-white/30 backdrop-blur-md border border-white/40 p-5 sm:p-8 md:p-10 rounded-2xl shadow-xl lift-hover">
          <div className="mb-4">
            <label className="block text-gray-800 font-bold text-base sm:text-lg mb-2">Name</label>
            <input
              type="text"
              className="w-full px-4 sm:px-5 py-3 text-base sm:text-lg border border-white/60 bg-white/30 text-gray-900 placeholder:text-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
              placeholder="Your name"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-800 font-bold text-base sm:text-lg mb-2">Email</label>
            <input
              type="email"
              className="w-full px-4 sm:px-5 py-3 text-base sm:text-lg border border-white/60 bg-white/30 text-gray-900 placeholder:text-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
              placeholder="Your email"
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-800 font-bold text-base sm:text-lg mb-2">Message</label>
            <textarea
              className="w-full px-4 sm:px-5 py-3 text-base sm:text-lg border border-white/60 bg-white/30 text-gray-900 placeholder:text-gray-700 rounded-lg focus:outline-none focus:border-blue-500 h-36 sm:h-44"
              placeholder="Your message"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-orange-500 text-white font-bold text-base sm:text-lg py-3 px-4 rounded-lg hover:bg-orange-600"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
    </div>
  );
}

export default Contact;
