import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Seo from '../components/Seo';
import { FaMountain, FaGlobeAsia, FaUserFriends, FaCheckCircle } from 'react-icons/fa';
import { MdTwoWheeler } from 'react-icons/md';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const perks = [
  'Book Leh Ladakh, Spiti & Himalayan bike tours',
  'Track all bookings from your personal dashboard',
  'Secure payments via UPI, Card, or COD',
  '24/7 travel support on WhatsApp & phone',
];

function Signup() {
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setError('');
    setSuccess(false);

    if (formState.password !== formState.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (formState.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formState.fullName,
          email: formState.email,
          password: formState.password,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Signup failed. Please try again.');
      }

      setSuccess(true);
      setMessage('Account created! Login to start booking your adventures.');
      setFormState({ fullName: '', email: '', password: '', confirmPassword: '' });
    } catch (err) {
      setError(err.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRedirectToLogin = () => {
    navigate('/login', { state: { from: location.state?.from } });
  };

  return (
    <div
      className="relative min-h-screen page-enter"
      style={{
        backgroundImage:
          "linear-gradient(135deg, rgba(2,6,23,0.9) 0%, rgba(120,53,15,0.6) 45%, rgba(15,23,42,0.95) 100%), url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <Seo
        title="Sign Up | Join TravelGO — Adventure Awaits"
        description="Create your TravelGO account to book bike tours, explore destinations, and manage your travel plans across India."
      />

      <div className="relative min-h-[calc(100vh-6rem)] flex items-center px-4 py-8 sm:px-6">
        <div className="max-w-6xl mx-auto w-full grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left — Signup form */}
          <div className="relative order-2 lg:order-1">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 flex gap-1">
              {[...Array(12)].map((_, i) => (
                <span key={i} className="h-3 w-3 rounded-full bg-slate-700 border border-slate-600" />
              ))}
            </div>

            <div className="rounded-[32px] border border-white/15 bg-slate-950/80 backdrop-blur-xl shadow-2xl shadow-black/50 overflow-hidden">
              <div className="bg-gradient-to-r from-orange-600 to-orange-800 px-8 py-5 border-b border-orange-700/50">
                <p className="text-[10px] uppercase tracking-[0.4em] text-orange-200/80">Travel Passport</p>
                <h2 className="text-2xl font-bold text-white mt-1">Join the Adventure</h2>
              </div>

              <div className="p-8">
                <p className="text-sm text-slate-400 mb-6">
                  Create your free account and start exploring India&apos;s best bike routes.
                </p>

                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formState.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                      className="w-full rounded-2xl border border-white/15 bg-slate-900/80 px-4 py-3.5 text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      className="w-full rounded-2xl border border-white/15 bg-slate-900/80 px-4 py-3.5 text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20 transition"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                        Password
                      </label>
                      <input
                        type="password"
                        name="password"
                        value={formState.password}
                        onChange={handleChange}
                        placeholder="Min 6 chars"
                        required
                        className="w-full rounded-2xl border border-white/15 bg-slate-900/80 px-4 py-3.5 text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                        Confirm
                      </label>
                      <input
                        type="password"
                        name="confirmPassword"
                        value={formState.confirmPassword}
                        onChange={handleChange}
                        placeholder="Repeat password"
                        required
                        className="w-full rounded-2xl border border-white/15 bg-slate-900/80 px-4 py-3.5 text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20 transition"
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="rounded-2xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-300">
                      {error}
                    </div>
                  )}
                  {success && (
                    <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/20 px-4 py-3 text-sm text-emerald-300">
                      {message}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 py-3.5 text-base font-bold text-white shadow-lg shadow-emerald-900/40 hover:from-emerald-400 hover:to-emerald-500 transition disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Creating passport...' : 'Create My TravelGO Account'}
                  </button>
                </form>

                <div className="mt-6 pt-6 border-t border-white/10 text-center">
                  <p className="text-sm text-slate-400">
                    Already a member?{' '}
                    <button
                      type="button"
                      onClick={handleRedirectToLogin}
                      className="text-orange-400 hover:text-orange-300 font-semibold"
                    >
                      Login here
                    </button>
                  </p>
                </div>
              </div>

              <div className="px-8 py-4 bg-slate-900/50 border-t border-white/5 flex justify-between text-[10px] uppercase tracking-widest text-slate-500">
                <span>New Member</span>
                <span>Free Signup</span>
                <span>TravelGO</span>
              </div>
            </div>
          </div>

          {/* Right — Brand panel */}
          <div className="order-1 lg:order-2 hidden lg:block">
            <div className="inline-flex items-center gap-3 rounded-2xl bg-white/10 border border-white/15 px-4 py-2 backdrop-blur-sm">
              <MdTwoWheeler className="text-2xl text-orange-400" />
              <span className="text-sm font-semibold text-white">Start Your Journey Today</span>
            </div>
            <h1 className="mt-8 text-5xl font-extrabold text-white leading-tight">
              Explore India
              <span className="block text-emerald-400">on two wheels.</span>
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-md">
              Join thousands of riders who trust TravelGO for Himalayan expeditions, scenic road trips, and unforgettable mountain adventures.
            </p>

            <ul className="mt-10 space-y-4">
              {perks.map((perk) => (
                <li key={perk} className="flex items-center gap-3 text-slate-200">
                  <FaCheckCircle className="text-emerald-400 shrink-0" />
                  {perk}
                </li>
              ))}
            </ul>

            <div className="mt-12 flex gap-6">
              <div className="flex items-center gap-3 rounded-2xl bg-black/30 border border-white/10 px-5 py-4 backdrop-blur-sm">
                <FaGlobeAsia className="text-3xl text-orange-400" />
                <div>
                  <p className="font-bold text-white">Pan-India</p>
                  <p className="text-xs text-slate-400">Multiple regions</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-black/30 border border-white/10 px-5 py-4 backdrop-blur-sm">
                <FaUserFriends className="text-3xl text-emerald-400" />
                <div>
                  <p className="font-bold text-white">Community</p>
                  <p className="text-xs text-slate-400">Rider network</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-black/30 border border-white/10 px-5 py-4 backdrop-blur-sm">
                <FaMountain className="text-3xl text-sky-400" />
                <div>
                  <p className="font-bold text-white">Himalaya</p>
                  <p className="text-xs text-slate-400">Epic routes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
