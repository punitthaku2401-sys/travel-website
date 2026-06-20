import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { formatCurrency, calculateTripAmount, getAdvancePaymentAmount } from '../utils/tripPricing';

const formatDate = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

function BookingDetails() {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const token = localStorage.getItem('travelgo_token');
        const response = await fetch(`${API_BASE}/api/bookings/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || 'Unable to load booking');
        }
        setBooking(data);
      } catch (err) {
        setError(err.message || 'Unable to load booking');
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [API_BASE, id]);

  const tripAmount = booking
    ? booking.amount > 0
      ? booking.amount
      : calculateTripAmount(booking.destination, booking.travelers)
    : 0;

  const advancePaid = booking
    ? booking.advancePaid > 0
      ? booking.advancePaid
      : booking.paymentStatus === 'paid' && booking.paymentMethod !== 'cod'
        ? getAdvancePaymentAmount()
        : 0
    : 0;

  const balanceDue = Math.max(tripAmount - advancePaid, 0);

  return (
    <div
      className="min-h-screen py-8 px-4 sm:px-6 page-enter"
      style={{
        backgroundImage:
          "linear-gradient(rgba(2,6,23,0.9), rgba(2,6,23,0.95)), url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-4xl mx-auto">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 font-semibold mb-6"
        >
          ← Back to Dashboard
        </Link>

        <div className="rounded-[32px] border border-white/10 bg-slate-950/80 backdrop-blur-xl shadow-2xl p-6 md:p-8 text-white">
          {loading ? (
            <p className="text-slate-400">Loading booking details...</p>
          ) : error ? (
            <p className="text-red-300">{error}</p>
          ) : booking ? (
            <>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-orange-400">Booking Details</p>
                  <h1 className="mt-2 text-3xl font-bold">{booking.destination} Bike Tour</h1>
                  <p className="mt-2 text-slate-400 text-sm">Ref: {booking._id}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span
                    className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                      booking.paymentStatus === 'paid'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {booking.paymentStatus === 'paid' ? 'Paid' : 'Payment Pending'}
                  </span>
                  <span
                    className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                      booking.status === 'cancelled'
                        ? 'bg-red-500/20 text-red-300'
                        : 'bg-sky-500/20 text-sky-300'
                    }`}
                  >
                    {booking.status === 'cancelled' ? 'Cancelled' : 'Confirmed'}
                  </span>
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  { label: 'Traveler', value: booking.fullName },
                  { label: 'Destination', value: booking.destination },
                  { label: 'Start Date', value: formatDate(booking.startDate) },
                  { label: 'End Date', value: formatDate(booking.endDate) },
                  { label: 'Bike Type', value: booking.bikeType },
                  { label: 'Travelers', value: booking.travelers },
                  { label: 'Payment Method', value: booking.paymentMethod?.toUpperCase() },
                  { label: 'Estimated Total', value: formatCurrency(tripAmount) },
                  { label: 'Advance Paid', value: formatCurrency(advancePaid) },
                  { label: 'Balance Due', value: formatCurrency(balanceDue) },
                  { label: 'Contact', value: `${booking.email} / ${booking.phone}` },
                  { label: 'Transaction ID', value: booking.transactionId || 'Not available' },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl bg-black/30 border border-white/10 p-5">
                    <p className="text-xs text-slate-500 uppercase tracking-wider">{item.label}</p>
                    <p className="mt-2 font-semibold text-white break-all">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs text-slate-500 uppercase">Special Request</p>
                <p className="mt-2 text-slate-200">{booking.specialRequest || 'No special requests'}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/helpdesk"
                  className="rounded-full border border-white/20 px-6 py-2.5 text-sm font-medium hover:bg-white/10 transition"
                >
                  Need Help?
                </Link>
                {booking.status !== 'cancelled' && (
                  <Link
                    to="/booknow"
                    className="rounded-full bg-orange-500 px-6 py-2.5 text-sm font-semibold hover:bg-orange-400 transition"
                  >
                    Book Another Trip
                  </Link>
                )}
              </div>
            </>
          ) : (
            <p className="text-slate-400">No booking found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default BookingDetails;
