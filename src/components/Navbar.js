

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scroll, setScroll] = useState(false);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition duration-300 section-enter ${
        scroll ? "bg-black shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-white text-2xl font-bold">
          Travel<span className="text-orange-500">GO</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-white font-medium">
          <li><Link to="/" className="hover:text-orange-400">Home</Link></li>
          <li><Link to="/about" className="hover:text-orange-400">About</Link></li>
          <li><Link to="/destinations" className="hover:text-orange-400">Destinations</Link></li>
          <li><Link to="/blog" className="hover:text-orange-400">Blog</Link></li>
          <li><Link to="/contact" className="hover:text-orange-400">Contact Us</Link></li>
          <li><Link to="/signup" className="hover:text-orange-400">Signup</Link></li>
          <li><Link to="/login" className="hover:text-orange-400">Login</Link></li>
        </ul>

        {/* Button */}
        <Link to="/booknow">
          <button className="bg-orange-500 text-white px-4 py-2 rounded-lg mt-3 hover:bg-orange-600">
            Book Now
          </button>
        </Link>

        {/* Mobile Menu Icon */}
        <div
          className="md:hidden text-white text-2xl cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black text-white px-6 py-4 space-y-4">
          <p><Link to="/" className="hover:text-orange-400 block">Home</Link></p>
          <p><Link to="/about" className="hover:text-orange-400 block">About</Link></p>
          <p><Link to="/destinations" className="hover:text-orange-400 block">Destinations</Link></p>
          <p><Link to="/blog" className="hover:text-orange-400 block">Blog</Link></p>
          <p><Link to="/contact" className="hover:text-orange-400 block">Contact Us</Link></p>
          <p><Link to="/signup" className="hover:text-orange-400 block">Signup</Link></p>
          <p><Link to="/login" className="hover:text-orange-400 block">Login</Link></p>
          <p><Link to="/booknow" className="hover:text-orange-400 block">Book Now</Link></p>
        </div>
      )}
    </nav>
  );
};

export default Navbar;