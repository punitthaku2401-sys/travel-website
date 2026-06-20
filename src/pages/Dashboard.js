import { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Seo from '../components/Seo';
import { calculateTripAmount, formatCurrency, getAdvancePaymentAmount } from '../utils/tripPricing';
import {
  FaCalendarAlt,
  FaCheckCircle,
  FaClock,
  FaMapMarkerAlt,
  FaMotorcycle,
  FaRedo,
  FaTimesCircle,
  FaWallet,
} from 'react-icons/fa';
import { MdTwoWheeler } from 'react-icons/md';

const FILTERS = [
  { id: 'all', label: 'All Trips' },
  { id: 'active', label: 'Active' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'cancelled', label: 'Cancelled' },
];

const formatDate = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

const getTripAmount = (booking) =>
  booking.amount && booking.amount > 0
    ? booking.amount
    : calculateTripAmount(booking.destination, booking.travelers);

const getAdvancePaid = (booking) =>
  booking.advancePaid > 0 ? booking.advancePaid : booking.paymentStatus === 'paid' && booking.paymentMethod !== 'cod' ? getAdvancePaymentAmount() : 0;

const isUpcoming = (booking) => {
  if (booking.status === 'cancelled') return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(booking.startDate);
  return !Number.isNaN(start.getTime()) && start >= today;
};

function Dashboard() {
  const { token, user } = useContext(AuthContext);
  const location = useLocation();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancellingId, setCancellingId] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [successMessage, setSuccessMessage] = useState(location.state?.message || '');

  const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const fetchBookings = useCallback(async () => {
    if (!token) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE}/api/bookings`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to load bookings');
      }
      setBookings(data);
    } catch (err) {
      setError(err.message || 'Unable to load bookings');
    } finally {
      setLoading(false);
    }
  }, [API_BASE, token]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  useEffect(() => {
    if (location.state?.bookingSuccess) {
      setSuccessMessage(location.state.message || 'Booking updated successfully.');
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const stats = useMemo(() => {
    const active = bookings.filter((b) => b.status !== 'cancelled');
    const upcoming = bookings.filter(isUpcoming);
    const paid = bookings.filter((b) => b.paymentStatus === 'paid');
    const pending = bookings.filter((b) => b.paymentStatus === 'pending' && b.status !== 'cancelled');
    const totalAdvance = paid.reduce((sum, b) => sum + getAdvancePaid(b), 0);

    return {
      total: bookings.length,
      active: active.length,
      upcoming: upcoming.length,
      paid: paid.length,
      pending: pending.length,
      cancelled: bookings.filter((b) => b.status === 'cancelled').length,
      totalSpend: totalAdvance,
    };
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    switch (activeFilter) {
      case 'active':
        return bookings.filter((b) => b.status !== 'cancelled');
      case 'upcoming':
        return bookings.filter(isUpcoming);
      case 'cancelled':
        return bookings.filter((b) => b.status === 'cancelled');
      default:
        return bookings;
    }
  }, [bookings, activeFilter]);

  const nextTrip = useMemo(() => bookings.find(isUpcoming), [bookings]);

  const handleCancel = async (bookingId) => {
    if (!token || !window.confirm('Are you sure you want to cancel this booking?')) return;
    setCancellingId(bookingId);
    setError('');

    try {
      const response = await fetch(`${API_BASE}/api/bookings/${bookingId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Unable to cancel booking');
      }
      setBookings((prev) => prev.map((booking) => (booking._id === bookingId ? data.booking : booking)));
      setSuccessMessage('Booking cancelled successfully.');
    } catch (err) {
      setError(err.message || 'Cancellation failed');
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed text-white page-enter"
      style={{
        backgroundImage:
          "linear-gradient(rgba(2,6,23,0.82), rgba(2,6,23,0.9)), url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1800&q=80')",
      }}
    >
      <Seo title="My Dashboard | TravelGO" description="Manage your bike tour bookings, payments, and upcoming trips." />

      <div className="min-h-screen backdrop-blur-sm py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <header className="rounded-[32px] border border-white/10 bg-slate-950/60 p-6 md:p-8 shadow-2xl">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-orange-400">TravelGO Dashboard</p>
                <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
                  Welcome back, {user?.fullName?.split(' ')[0] || 'Traveler'}
                </h1>
                <p className="mt-3 text-slate-300 max-w-2xl">
                  Track bookings, payment status, and upcoming rides — all in one place.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={fetchBookings}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium hover:bg-white/10 transition"
                >
                  <FaRedo className={loading ? 'animate-spin' : ''} /> Refresh
                </button>
                <Link
                  to="/booknow"
                  className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-orange-400 transition shadow-lg shadow-orange-900/30"
                >
                  <MdTwoWheeler /> Book New Trip
                </Link>
              </div>
            </div>
          </header>

          {successMessage && (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-4 text-emerald-200 flex items-center gap-3">
              <FaCheckCircle className="text-emerald-400 shrink-0" />
              <p>{successMessage}</p>
            </div>
          )}

          {/* Stats */}
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Total Bookings', value: stats.total, icon: FaMotorcycle, color: 'text-orange-400' },
              { label: 'Upcoming Trips', value: stats.upcoming, icon: FaCalendarAlt, color: 'text-sky-400' },
              { label: 'Paid Bookings', value: stats.paid, icon: FaCheckCircle, color: 'text-emerald-400' },
              { label: 'Advance Paid', value: formatCurrency(stats.totalSpend), icon: FaWallet, color: 'text-amber-400' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-[24px] border border-white/10 bg-slate-950/70 p-5 shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <Icon className={`text-xl ${item.color}`} />
                    <span className="text-2xl font-bold text-white">{item.value}</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-400">{item.label}</p>
                </div>
              );
            })}
          </section>

          {/* Next trip highlight */}
          {nextTrip && (
            <section className="rounded-[28px] border border-orange-500/30 bg-gradient-to-r from-orange-950/60 to-slate-950/80 p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.3em] text-orange-300">Next Adventure</p>
              <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <FaMapMarkerAlt className="text-orange-400" />
                    {nextTrip.destination}
                  </h2>
                  <p className="mt-2 text-slate-300">
                    {formatDate(nextTrip.startDate)} → {formatDate(nextTrip.endDate)} • {nextTrip.bikeType}
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    {nextTrip.travelers} traveler(s) • Advance {formatCurrency(getAdvancePaid(nextTrip))} paid • Total {formatCurrency(getTripAmount(nextTrip))}
                  </p>
                </div>
                <Link
                  to={`/booking-details/${nextTrip._id}`}
                  className="inline-flex w-fit rounded-full bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-400 transition"
                >
                  View Trip Details
                </Link>
              </div>
            </section>
          )}

          {/* Filters + bookings */}
          <section className="rounded-[32px] border border-white/10 bg-slate-950/60 p-6 md:p-8 shadow-2xl">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-white">My Bookings</h2>
                <p className="text-sm text-slate-400 mt-1">
                  {stats.active} active • {stats.pending} payment pending • {stats.cancelled} cancelled
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {FILTERS.map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      activeFilter === filter.id
                        ? 'bg-orange-500 text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-white/10'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="py-12 text-center text-slate-400">
                <FaClock className="mx-auto text-2xl mb-3 animate-pulse" />
                Loading your bookings...
              </div>
            ) : error ? (
              <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-red-200">
                {error}
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="py-12 text-center">
                <MdTwoWheeler className="mx-auto text-5xl text-slate-600 mb-4" />
                <p className="text-slate-300 text-lg">No bookings in this category yet.</p>
                <p className="text-slate-500 text-sm mt-2">Plan your first Himalayan ride today.</p>
                <Link
                  to="/booknow"
                  className="mt-6 inline-flex rounded-full bg-orange-500 px-8 py-3 font-semibold text-white hover:bg-orange-400 transition"
                >
                  Book Your First Trip
                </Link>
              </div>
            ) : (
              <div className="space-y-5">
                {filteredBookings.map((booking) => (
                  <article
                    key={booking._id}
                    className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6 transition hover:border-orange-500/20"
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs uppercase tracking-wider text-orange-300 font-semibold">
                            {booking.destination}
                          </span>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              booking.paymentStatus === 'paid'
                                ? 'bg-emerald-500/15 text-emerald-300'
                                : 'bg-amber-500/15 text-amber-300'
                            }`}
                          >
                            {booking.paymentStatus === 'paid' ? 'Paid' : 'Payment Pending'}
                          </span>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              booking.status === 'cancelled'
                                ? 'bg-red-500/15 text-red-300'
                                : 'bg-sky-500/15 text-sky-300'
                            }`}
                          >
                            {booking.status === 'cancelled' ? 'Cancelled' : 'Confirmed'}
                          </span>
                        </div>

                        <h3 className="mt-3 text-xl font-bold text-white">{booking.destination} Bike Tour</h3>
                        <p className="mt-2 text-sm text-slate-400">
                          Booked on {formatDate(booking.createdAt)} • ID: {booking._id.slice(-8).toUpperCase()}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-2xl font-bold text-white">{formatCurrency(getTripAmount(booking))}</p>
                        <p className="text-xs text-emerald-400 mt-1">
                          Advance paid: {formatCurrency(getAdvancePaid(booking))}
                        </p>
                        <p className="text-xs text-slate-500 mt-1 uppercase">{booking.paymentMethod}</p>
                      </div>
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      <div className="rounded-xl bg-black/30 border border-white/5 p-4">
                        <p className="text-xs text-slate-500">Travel Dates</p>
                        <p className="mt-1 text-sm font-semibold text-white">
                          {formatDate(booking.startDate)} – {formatDate(booking.endDate)}
                        </p>
                      </div>
                      <div className="rounded-xl bg-black/30 border border-white/5 p-4">
                        <p className="text-xs text-slate-500">Bike & Riders</p>
                        <p className="mt-1 text-sm font-semibold text-white">
                          {booking.bikeType} • {booking.travelers} pax
                        </p>
                      </div>
                      <div className="rounded-xl bg-black/30 border border-white/5 p-4">
                        <p className="text-xs text-slate-500">Contact</p>
                        <p className="mt-1 text-sm font-semibold text-white truncate">{booking.phone}</p>
                      </div>
                      <div className="rounded-xl bg-black/30 border border-white/5 p-4">
                        <p className="text-xs text-slate-500">Transaction</p>
                        <p className="mt-1 text-sm font-semibold text-white truncate">
                          {booking.transactionId || '—'}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <Link
                        to={`/booking-details/${booking._id}`}
                        className="rounded-full bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-400 transition"
                      >
                        View Details
                      </Link>
                      {booking.status !== 'cancelled' && (
                        <button
                          type="button"
                          disabled={cancellingId === booking._id}
                          onClick={() => handleCancel(booking._id)}
                          className="inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-500/10 px-5 py-2.5 text-sm font-semibold text-red-300 hover:bg-red-500/20 transition disabled:opacity-60"
                        >
                          <FaTimesCircle />
                          {cancellingId === booking._id ? 'Cancelling...' : 'Cancel Booking'}
                        </button>
                      )}
                      <Link
                        to="/helpdesk"
                        className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition"
                      >
                        Get Help
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Quick links */}
          <section className="grid gap-4 sm:grid-cols-3">
            {[
              { to: '/destinations', label: 'Explore Destinations', desc: 'Find your next route' },
              { to: '/helpdesk', label: 'Help Desk', desc: '24/7 travel support' },
              { to: '/contact', label: 'Contact Us', desc: 'Send a message' },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="rounded-2xl border border-white/10 bg-slate-950/50 p-5 hover:border-orange-500/30 hover:bg-slate-900/60 transition"
              >
                <p className="font-semibold text-white">{link.label}</p>
                <p className="text-sm text-slate-400 mt-1">{link.desc}</p>
              </Link>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
