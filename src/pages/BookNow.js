import { useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Seo from '../components/Seo';
import { calculateTripAmount, formatCurrency, getAdvancePaymentAmount } from '../utils/tripPricing';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const normalizePhone = (phone = '') => {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) return digits;
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  return digits.slice(-10);
};

const BookNowPage = () => {
  const { token, isAuthenticated, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [razorpayKeyId, setRazorpayKeyId] = useState(process.env.REACT_APP_RAZORPAY_KEY_ID || '');
  const [paymentReady, setPaymentReady] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    destination: 'Leh Ladakh',
    startDate: '',
    endDate: '',
    bikeType: 'Royal Enfield Classic 350',
    travelers: 1,
    specialRequest: '',
    paymentMethod: 'upi',
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('info');
  const [loading, setLoading] = useState(false);

  const tripAmount = useMemo(
    () => calculateTripAmount(formData.destination, formData.travelers),
    [formData.destination, formData.travelers]
  );
  const advanceAmount = getAdvancePaymentAmount();
  const balanceAmount = Math.max(tripAmount - advanceAmount, 0);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: location.pathname } });
    }
  }, [isAuthenticated, navigate, location.pathname]);

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || user.fullName || '',
        email: prev.email || user.email || '',
      }));
    }
  }, [user]);

  useEffect(() => {
    const loadPaymentConfig = async () => {
      if (!token) return;
      try {
        const response = await fetch(`${API_BASE}/api/bookings/payment-config`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (response.ok && data.configured && data.keyId) {
          setRazorpayKeyId(data.keyId);
          setPaymentReady(true);
        } else {
          setPaymentReady(false);
        }
      } catch (error) {
        setPaymentReady(false);
      }
    };

    loadPaymentConfig();
  }, [token]);

  const loadRazorpayScript = () =>
    new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const showMessage = (text, type = 'info') => {
    setMessage(text);
    setMessageType(type);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildBookingPayload = () => ({
    fullName: formData.fullName.trim(),
    email: formData.email.trim(),
    phone: formData.phone.trim(),
    destination: formData.destination,
    startDate: formData.startDate,
    endDate: formData.endDate,
    bikeType: formData.bikeType,
    travelers: Number(formData.travelers),
    specialRequest: formData.specialRequest.trim(),
    paymentMethod: formData.paymentMethod,
    amount: tripAmount,
    currency: 'INR',
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    if (!formData.fullName || !formData.email || !formData.phone || !formData.startDate || !formData.endDate) {
      showMessage('Please fill in all required fields.', 'error');
      return;
    }

    if (new Date(formData.endDate) < new Date(formData.startDate)) {
      showMessage('End date cannot be before start date.', 'error');
      return;
    }

    if (!isAuthenticated || !token) {
      showMessage('Please login before booking.', 'error');
      return;
    }

    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };

    try {
      setLoading(true);

      if (formData.paymentMethod === 'cod') {
        const response = await fetch(`${API_BASE}/api/bookings`, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            ...buildBookingPayload(),
            paymentStatus: 'pending',
            transactionId: '',
          }),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || 'Booking failed');
        }

        navigate('/dashboard', { state: { bookingSuccess: true, message: 'Booking confirmed. Pay on arrival.' } });
        return;
      }

      if (!razorpayKeyId || !paymentReady) {
        throw new Error('Online payment is not configured. Use Pay on Arrival or add Razorpay keys in backend/.env.');
      }

      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error('Razorpay checkout could not load. Check your internet connection.');
      }

      const orderResponse = await fetch(`${API_BASE}/api/bookings/create-order`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          destination: formData.destination,
          travelers: Number(formData.travelers),
          paymentMethod: formData.paymentMethod,
          notes: {
            destination: formData.destination,
            bikeType: formData.bikeType,
          },
        }),
      });

      const orderData = await orderResponse.json();
      if (!orderResponse.ok) {
        throw new Error(orderData.message || 'Payment order could not be created');
      }

      const bookingData = {
        ...buildBookingPayload(),
        razorpayOrderId: orderData.id,
      };

      const options = {
        key: orderData.keyId || razorpayKeyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'TravelGO',
        description: `${formData.destination} bike tour booking`,
        order_id: orderData.id,
        prefill: {
          name: formData.fullName,
          email: formData.email,
          contact: normalizePhone(formData.phone),
        },
        notes: {
          destination: formData.destination,
          bikeType: formData.bikeType,
        },
        theme: { color: '#f97316' },
        handler: async (response) => {
          try {
            const verifyResponse = await fetch(`${API_BASE}/api/bookings/verify-payment`, {
              method: 'POST',
              headers,
              body: JSON.stringify({
                bookingData,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyResponse.json();
            if (!verifyResponse.ok) {
              throw new Error(verifyData.message || 'Payment verification failed');
            }

            navigate('/dashboard', {
              state: {
                bookingSuccess: true,
                message: 'Payment successful. Your trip is confirmed!',
              },
            });
          } catch (verifyError) {
            showMessage(verifyError.message || 'Payment verification failed', 'error');
          } finally {
            setLoading(false);
          }
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
            showMessage('Payment cancelled. Your booking was not created.', 'error');
          },
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.on('payment.failed', (response) => {
        setLoading(false);
        showMessage(
          response.error?.description || response.error?.reason || 'Payment failed. Please try again.',
          'error'
        );
      });
      razorpay.open();
    } catch (error) {
      showMessage(error.message || 'Booking submission error', 'error');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-orange-950 text-white py-12 px-4 page-enter">
      <Seo
        title="Book Your Ride | TravelGO"
        description="Book your next bike tour with TravelGO. Secure payments, tailored routes, and premium riding experiences across top Indian destinations."
        keywords="book bike tour, travel booking, ride booking, adventure travel booking"
      />
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-start section-enter">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl p-8 lift-hover">
          <h1 className="text-4xl font-bold mb-2 text-orange-400">Book Your Ride</h1>
          <p className="text-gray-300 mb-6">
            Complete your trip details and pay securely through Razorpay or choose Pay on Arrival.
          </p>

          <div className="mb-6 rounded-2xl border border-orange-500/30 bg-orange-500/10 p-4 space-y-3">
            <div>
              <p className="text-sm text-orange-200">Estimated trip cost</p>
              <p className="text-2xl font-bold text-white mt-1">{formatCurrency(tripAmount)}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-black/20 p-3 border border-white/10">
                <p className="text-slate-400">Advance now</p>
                <p className="text-lg font-bold text-emerald-300">{formatCurrency(advanceAmount)}</p>
              </div>
              <div className="rounded-xl bg-black/20 p-3 border border-white/10">
                <p className="text-slate-400">Pay on trip</p>
                <p className="text-lg font-bold text-orange-300">{formatCurrency(balanceAmount)}</p>
              </div>
            </div>
            <p className="text-xs text-slate-400">
              {formData.travelers} traveler(s) • {formData.destination} • Online booking secures your slot with ₹1 advance only
            </p>
          </div>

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
                placeholder="10-digit mobile number"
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
                  required
                  className="w-full p-3 rounded-xl bg-white/10 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">Special Request</label>
              <textarea
                rows="3"
                name="specialRequest"
                value={formData.specialRequest}
                onChange={handleChange}
                placeholder="Any special requirements..."
                className="w-full p-3 rounded-xl bg-white/10 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div className="rounded-xl border border-gray-700 p-4 bg-black/20">
              <p className="text-sm font-semibold mb-3 text-orange-300">Payment Method</p>
              <div className="grid sm:grid-cols-3 gap-3 text-sm">
                <label className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 cursor-pointer hover:bg-white/5">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={formData.paymentMethod === 'upi'}
                    onChange={handleChange}
                  />
                  UPI (Razorpay)
                </label>
                <label className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 cursor-pointer hover:bg-white/5">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleChange}
                  />
                  Card (Razorpay)
                </label>
                <label className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 cursor-pointer hover:bg-white/5">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleChange}
                  />
                  Pay on Arrival
                </label>
              </div>
              {formData.paymentMethod !== 'cod' && !paymentReady && (
                <p className="mt-3 text-xs text-amber-300">
                  Online payment keys are missing on the server. Add Razorpay keys in backend/.env or use Pay on Arrival.
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 transition duration-300 py-3 rounded-xl font-semibold text-lg shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading
                ? 'Processing...'
                : formData.paymentMethod === 'cod'
                  ? 'Confirm Booking (COD)'
                  : `Pay ${formatCurrency(advanceAmount)} Advance & Book`}
            </button>

            {message && (
              <p
                className={`text-sm text-center rounded-xl px-4 py-3 ${
                  messageType === 'error'
                    ? 'bg-red-500/15 text-red-200 border border-red-500/20'
                    : 'bg-emerald-500/15 text-emerald-200 border border-emerald-500/20'
                }`}
              >
                {message}
              </p>
            )}
          </form>
        </div>

        <div className="relative lift-hover sticky top-28">
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/20">
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
              alt="Bike Travel"
              className="w-full h-[420px] object-cover"
            />
          </div>

          <div className="mt-6 rounded-2xl bg-black/60 backdrop-blur-md p-6 border border-white/20 space-y-4">
            <h2 className="text-2xl font-bold text-orange-400">Secure Payment</h2>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>• Only {formatCurrency(advanceAmount)} advance charged online via Razorpay</li>
              <li>• Remaining amount payable before or during the trip</li>
              <li>• Instant confirmation on your dashboard</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookNowPage;
