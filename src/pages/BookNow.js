import { useState } from "react";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";
const RAZORPAY_KEY_ID = process.env.REACT_APP_RAZORPAY_KEY_ID || "";

const BookNowPage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    destination: "Leh Ladakh",
    startDate: "",
    endDate: "",
    bikeType: "Royal Enfield Classic 350",
    travelers: 1,
    specialRequest: "",
    paymentMethod: "upi",
    upiId: "",
    cardNumber: "",
    cardName: "",
    cardExpiry: "",
    cardCvv: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const loadRazorpayScript = () =>
    new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    if (formData.paymentMethod === "upi" && !formData.upiId.trim()) {
      setMessage("UPI ID required hai.");
      return;
    }

    if (
      formData.paymentMethod === "card" &&
      (!formData.cardNumber || !formData.cardName || !formData.cardExpiry || !formData.cardCvv)
    ) {
      setMessage("Card payment details complete karo.");
      return;
    }

    const payload = {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      destination: formData.destination,
      startDate: formData.startDate,
      endDate: formData.endDate,
      bikeType: formData.bikeType,
      travelers: Number(formData.travelers),
      specialRequest: formData.specialRequest,
      paymentMethod: formData.paymentMethod,
    };

    try {
      setLoading(true);
      if (formData.paymentMethod === "cod") {
        const codResponse = await fetch(`${API_BASE}/api/bookings`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...payload,
            paymentStatus: "pending",
            transactionId: "",
          }),
        });

        if (!codResponse.ok) {
          throw new Error("Booking failed");
        }

        setMessage("Booking confirmed. Payment pending (pay on arrival).");
        return;
      }

      if (!RAZORPAY_KEY_ID) {
        throw new Error("Razorpay key missing. Add REACT_APP_RAZORPAY_KEY_ID in .env");
      }

      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error("Payment SDK load nahi hua. Network check karo.");
      }

      const amount = 1000 * Number(formData.travelers || 1);

      const orderResponse = await fetch(`${API_BASE}/api/bookings/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      });

      if (!orderResponse.ok) {
        throw new Error("Payment order create nahi hua");
      }

      const order = await orderResponse.json();

      const options = {
        key: RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "TravelGO",
        description: `${formData.destination} ride booking`,
        order_id: order.id,
        prefill: {
          name: formData.fullName,
          email: formData.email,
          contact: formData.phone,
        },
        theme: { color: "#f97316" },
        handler: async (response) => {
          try {
            const verifyResponse = await fetch(`${API_BASE}/api/bookings/verify-payment`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                bookingData: payload,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            if (!verifyResponse.ok) {
              throw new Error("Payment verify nahi hua");
            }

            setMessage(`Booking confirmed. Payment successful (${response.razorpay_payment_id}).`);
          } catch (verifyError) {
            setMessage(verifyError.message || "Payment verification error");
          } finally {
            setLoading(false);
          }
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
            setMessage("Payment cancelled.");
          },
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      setMessage(error.message || "Booking submit error");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-orange-950 text-white py-12 px-4 page-enter">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center section-enter">
        
        {/* Left Side Form */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl p-8 lift-hover">
          <h1 className="text-4xl font-bold mb-2 text-orange-400">
            Book Your Ride
          </h1>
          <p className="text-gray-300 mb-8">
            Start your next adventure with us. Fill in your trip details and reserve your bike tour now.
          </p>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block mb-2 text-sm font-medium">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full p-3 rounded-xl bg-white/10 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full p-3 rounded-xl bg-white/10 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
                className="w-full p-3 rounded-xl bg-white/10 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">Destination</label>
              <select
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                className="w-full p-3 rounded-xl bg-white/10 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                <option className="text-black">Leh Ladakh</option>
                <option className="text-black">Manali</option>
                <option className="text-black">Spiti Valley</option>
                <option className="text-black">Rishikesh</option>
                <option className="text-black">Kasol</option>
              </select>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2 text-sm font-medium">Start Date</label>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-xl bg-white/10 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">End Date</label>
                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-xl bg-white/10 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2 text-sm font-medium">Bike Type</label>
                <select
                  name="bikeType"
                  value={formData.bikeType}
                  onChange={handleChange}
                  className="w-full p-3 rounded-xl bg-white/10 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
                >
                  <option className="text-black">Royal Enfield Classic 350</option>
                  <option className="text-black">Himalayan</option>
                  <option className="text-black">Meteor 350</option>
                  <option className="text-black">KTM Adventure</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">Travelers</label>
                <input
                  type="number"
                  name="travelers"
                  value={formData.travelers}
                  onChange={handleChange}
                  min="1"
                  placeholder="No. of travelers"
                  required
                  className="w-full p-3 rounded-xl bg-white/10 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">Special Request</label>
              <textarea
                rows="4"
                name="specialRequest"
                value={formData.specialRequest}
                onChange={handleChange}
                placeholder="Write your special requirements..."
                className="w-full p-3 rounded-xl bg-white/10 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
              ></textarea>
            </div>

            <div className="rounded-xl border border-gray-700 p-4 bg-black/20">
              <p className="text-sm font-semibold mb-3 text-orange-300">Payment Method</p>
              <div className="grid sm:grid-cols-3 gap-3 text-sm">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={formData.paymentMethod === "upi"}
                    onChange={handleChange}
                  />
                  UPI
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === "card"}
                    onChange={handleChange}
                  />
                  Card
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === "cod"}
                    onChange={handleChange}
                  />
                  Pay on Arrival
                </label>
              </div>

              {formData.paymentMethod === "upi" && (
                <div className="mt-4">
                  <input
                    type="text"
                    name="upiId"
                    value={formData.upiId}
                    onChange={handleChange}
                    placeholder="yourname@upi"
                    className="w-full p-3 rounded-xl bg-white/10 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
              )}

              {formData.paymentMethod === "card" && (
                <div className="mt-4 grid gap-3">
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    placeholder="Card Number"
                    className="w-full p-3 rounded-xl bg-white/10 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                  <input
                    type="text"
                    name="cardName"
                    value={formData.cardName}
                    onChange={handleChange}
                    placeholder="Name on Card"
                    className="w-full p-3 rounded-xl bg-white/10 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      name="cardExpiry"
                      value={formData.cardExpiry}
                      onChange={handleChange}
                      placeholder="MM/YY"
                      className="w-full p-3 rounded-xl bg-white/10 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                    <input
                      type="password"
                      name="cardCvv"
                      value={formData.cardCvv}
                      onChange={handleChange}
                      placeholder="CVV"
                      className="w-full p-3 rounded-xl bg-white/10 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                  </div>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 transition duration-300 py-3 rounded-xl font-semibold text-lg shadow-lg"
            >
              {loading ? "Processing..." : "Confirm Booking & Pay"}
            </button>
            {message && <p className="text-sm text-orange-300 text-center">{message}</p>}
          </form>
        </div>

        {/* Right Side Content */}
        <div className="relative lift-hover">
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/20">
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
              alt="Bike Travel"
              className="w-full h-[550px] object-cover"
            />
          </div>

          <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-6 rounded-2xl border border-white/20">
            <h2 className="text-2xl font-bold text-orange-400 mb-3">
              Adventure Awaits
            </h2>
            <p className="text-gray-200 mb-4">
              Explore mountains, valleys, and unforgettable roads with our premium bike travel experiences.
            </p>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-white/10 p-4 rounded-xl">
                <h3 className="font-semibold text-orange-300">Best Routes</h3>
                <p className="text-gray-300">Curated road trips & scenic destinations</p>
              </div>

              <div className="bg-white/10 p-4 rounded-xl">
                <h3 className="font-semibold text-orange-300">Safe Travel</h3>
                <p className="text-gray-300">Well-maintained bikes & support team</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookNowPage;