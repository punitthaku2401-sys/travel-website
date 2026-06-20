import { useState, useEffect, useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaMountain, FaBars, FaTimes, FaUserCircle } from 'react-icons/fa';
import { MdTwoWheeler } from 'react-icons/md';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/blog', label: 'Blog' },
  { to: '/helpdesk', label: 'Help Desk' },
  { to: '/contact', label: 'Contact' },
];

const linkClass = ({ isActive }) =>
  `relative px-1 py-2 text-sm font-medium transition-colors duration-200 ${
    isActive
      ? 'text-orange-400 after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-orange-400'
      : 'text-white/90 hover:text-orange-300'
  }`;

const mobileLinkClass = ({ isActive }) =>
  `block rounded-2xl px-4 py-3 text-base font-medium transition ${
    isActive
      ? 'bg-orange-500/20 text-orange-300 border border-orange-400/30'
      : 'text-white/90 hover:bg-white/10 hover:text-orange-300'
  }`;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scroll, setScroll] = useState(false);
  const { isAuthenticated, user, logout } = useContext(AuthContext);

  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scroll
            ? 'bg-slate-950/90 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-white/10 py-3'
            : 'bg-gradient-to-b from-black/60 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2.5 group" onClick={closeMenu}>
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 shadow-lg shadow-emerald-900/40 group-hover:scale-105 transition-transform">
              <FaMountain className="text-white text-lg" />
            </span>
            <div className="leading-tight">
              <span className="block text-xl font-extrabold tracking-tight text-white">
                Travel<span className="text-orange-400">GO</span>
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.25em] text-emerald-300/80">
                Ride Beyond Limits
              </span>
            </div>
          </Link>

          <ul className="hidden lg:flex items-center gap-6 xl:gap-7">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={linkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 transition"
                >
                  <FaUserCircle className="text-orange-400" />
                  {user?.fullName?.split(' ')[0] || 'Dashboard'}
                </Link>
                <Link
                  to="/booknow"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-900/30 hover:from-orange-400 hover:to-orange-500 transition"
                >
                  <MdTwoWheeler className="text-lg" />
                  Book Now
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="rounded-full px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/30 hover:from-emerald-400 hover:to-emerald-500 transition"
                >
                  Sign Up
                </Link>
                <Link
                  to="/login"
                  state={{ from: '/booknow' }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-900/30 hover:from-orange-400 hover:to-orange-500 transition"
                >
                  <MdTwoWheeler className="text-lg" />
                  Book Now
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="lg:hidden flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white text-xl"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={closeMenu}
            aria-label="Close menu"
          />
          <div className="absolute right-0 top-0 h-full w-[min(100%,320px)] bg-slate-950/95 backdrop-blur-xl border-l border-white/10 p-6 pt-24 overflow-y-auto">
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-400 mb-4">Explore India</p>
            <nav className="space-y-2">
              {navLinks.map((link) => (
                <NavLink key={link.to} to={link.to} className={mobileLinkClass} onClick={closeMenu}>
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={closeMenu}
                    className="flex items-center gap-3 rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-white"
                  >
                    <FaUserCircle className="text-orange-400 text-xl" />
                    <span className="font-medium">{user?.fullName || 'My Dashboard'}</span>
                  </Link>
                  <Link
                    to="/booknow"
                    onClick={closeMenu}
                    className="flex items-center justify-center gap-2 rounded-2xl bg-orange-500 px-4 py-3 font-semibold text-white"
                  >
                    <MdTwoWheeler /> Book a Trip
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      closeMenu();
                    }}
                    className="w-full rounded-2xl px-4 py-3 text-sm text-white/70 hover:text-white"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="block rounded-2xl border border-white/20 px-4 py-3 text-center font-medium text-white"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={closeMenu}
                    className="block rounded-2xl bg-emerald-600 px-4 py-3 text-center font-semibold text-white"
                  >
                    Create Account
                  </Link>
                  <Link
                    to="/login"
                    state={{ from: '/booknow' }}
                    onClick={closeMenu}
                    className="flex items-center justify-center gap-2 rounded-2xl bg-orange-500 px-4 py-3 font-semibold text-white"
                  >
                    <MdTwoWheeler /> Book Now
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
