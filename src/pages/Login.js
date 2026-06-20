import { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Seo from '../components/Seo';
import { FaMountain, FaLock, FaRoute, FaTicketAlt } from 'react-icons/fa';
import { MdTwoWheeler } from 'react-icons/md';

const highlights = [
  { icon: FaRoute, text: 'View all your bike tour bookings in one place' },
  { icon: MdTwoWheeler, text: 'Rebook faster with saved trip preferences' },
  { icon: FaTicketAlt, text: 'Track payment status and trip confirmations' },
  { icon: FaLock, text: 'Secure access with encrypted login' },
];

const Login = () => {
  const { login, loading, error } = useContext(AuthContext);
  const [formState, setFormState] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await login(formState.email, formState.password);
      const from = location.state?.from || '/dashboard';
      navigate(from, { replace: true });
    } catch (err) {
      setMessage(err.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <div
      className="relative min-h-screen page-enter"
      style={{
        backgroundImage:
          "linear-gradient(135deg, rgba(2,6,23,0.92) 0%, rgba(6,78,59,0.75) 50%, rgba(15,23,42,0.95) 100%), url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1800&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <Seo
        title="Login | TravelGO — Bike Tours & Mountain Trips"
        description="Login to your TravelGO account to manage bookings, view trip details, and plan your next bike adventure."
      />

      <div className="relative min-h-[calc(100vh-6rem)] flex items-center px-4 py-8 sm:px-6">
        <div className="max-w-6xl mx-auto w-full grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left — Brand panel */}
          <div className="hidden lg:block">
            <div className="inline-flex items-center gap-3 rounded-2xl bg-white/10 border border-white/15 px-4 py-2 backdrop-blur-sm">
              <FaMountain className="text-2xl text-emerald-400" />
              <span className="text-sm font-semibold text-white tracking-wide">TravelGO Member Access</span>
            </div>
            <h1 className="mt-8 text-5xl font-extrabold text-white leading-tight">
              Your next ride
              <span className="block text-orange-400">starts here.</span>
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-md">
              Sign in to unlock your dashboard, manage Himalayan bike tours, and continue planning unforgettable road trips across India.
            </p>

            <ul className="mt-10 space-y-5">
              {highlights.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/20 border border-orange-500/30">
                    <Icon className="text-orange-400" />
                  </span>
                  <span className="text-slate-200 pt-2">{text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-12 grid grid-cols-3 gap-4">
              {[
                { label: 'Destinations', value: '12+' },
                { label: 'Happy Riders', value: '500+' },
                { label: 'Routes', value: '25+' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-black/30 border border-white/10 p-4 text-center backdrop-blur-sm">
                  <p className="text-2xl font-bold text-orange-400">{stat.value}</p>
                  <p className="text-xs text-slate-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Login form (passport style) */}
          <div className="relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 flex gap-1">
              {[...Array(12)].map((_, i) => (
                <span key={i} className="h-3 w-3 rounded-full bg-slate-700 border border-slate-600" />
              ))}
            </div>

            <div className="rounded-[32px] border border-white/15 bg-slate-950/80 backdrop-blur-xl shadow-2xl shadow-black/50 overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-800 to-emerald-950 px-8 py-5 border-b border-emerald-700/50">
                <p className="text-[10px] uppercase tracking-[0.4em] text-emerald-300/80">Boarding Pass</p>
                <h2 className="text-2xl font-bold text-white mt-1">Welcome Back, Traveler</h2>
              </div>

              <div className="p-8">
                <p className="text-sm text-slate-400 mb-6">
                  Enter your credentials to access bookings and trip management.
                </p>

                <form className="space-y-5" onSubmit={handleSubmit}>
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
                      className="w-full rounded-2xl border border-white/15 bg-slate-900/80 px-4 py-3.5 text-white placeholder:text-slate-500 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                      Password
                    </label>
                    <input
                      type="password"
                      name="password"
                      value={formState.password}
                      onChange={handleChange}
                      placeholder="••••••••"
                      required
                      className="w-full rounded-2xl border border-white/15 bg-slate-900/80 px-4 py-3.5 text-white placeholder:text-slate-500 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/20 transition"
                    />
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
                      <input type="checkbox" className="accent-orange-500 rounded" />
                      Remember me
                    </label>
                    <Link to="/helpdesk" className="text-orange-400 hover:text-orange-300 font-medium">
                      Need help?
                    </Link>
                  </div>

                  {(message || error) && (
                    <div className="rounded-2xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-300">
                      {message || error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 py-3.5 text-base font-bold text-white shadow-lg shadow-orange-900/40 hover:from-orange-400 hover:to-orange-500 transition disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Boarding...' : 'Login & Continue Journey'}
                  </button>
                </form>

                <div className="mt-6 pt-6 border-t border-white/10 text-center">
                  <p className="text-sm text-slate-400">
                    New explorer?{' '}
                    <Link
                      to="/signup"
                      state={{ from: location.state?.from }}
                      className="text-emerald-400 hover:text-emerald-300 font-semibold"
                    >
                      Create your TravelGO account
                    </Link>
                  </p>
                </div>
              </div>

              <div className="px-8 py-4 bg-slate-900/50 border-t border-white/5 flex justify-between text-[10px] uppercase tracking-widest text-slate-500">
                <span>TravelGO</span>
                <span>Secure Login</span>
                <span>India Tours</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
