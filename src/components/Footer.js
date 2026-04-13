import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaWhatsapp } from "react-icons/fa";

const Footer = () => {

  const socialLinks = [
    { icon: <FaFacebookF />, link: "https://www.facebook.com/share/1CgDgDYRxj/" },
    { icon: <FaInstagram />, link: "https://www.instagram.com/mountain__chaser?igsh=MW96cXpqamlsODAyMw==" },
    { icon: <FaTwitter />, link: "https://twitter.com" },
    { icon: <FaYoutube />, link: "https://www.youtube.com/@The-Mountain_CHaser" },
    { icon: <FaWhatsapp />, link: "https://wa.me/919876543210" }
  ];

  return (
    <footer className="bg-gradient-to-r from-black via-gray-900 to-black text-white pt-14 pb-6 mt-16 section-enter">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 sm:grid-cols-2 gap-10">

        {/* Brand */}
        <div className="lift-hover">
          <h2 className="text-3xl font-bold text-orange-400 mb-4">TravelGo</h2>
          <p className="text-gray-400 text-sm leading-7">
            Discover the best travel experiences with us. Bike trips, road journeys,
            trekking adventures and unforgettable memories.
          </p>
        </div>

        {/* Quick Links */}
        <div className="lift-hover">
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3 text-gray-400">
            <li className="hover:text-orange-400 cursor-pointer transition">Home</li>
            <li className="hover:text-orange-400 cursor-pointer transition">About</li>
            <li className="hover:text-orange-400 cursor-pointer transition">Tours</li>
            <li className="hover:text-orange-400 cursor-pointer transition">Contact</li>
          </ul>
        </div>

        {/* Popular Destinations */}
        <div className="lift-hover">
          <h3 className="text-xl font-semibold mb-4">Top Destinations</h3>
          <ul className="space-y-3 text-gray-400">
            <li className="hover:text-orange-400 cursor-pointer transition">Leh Ladakh</li>
            <li className="hover:text-orange-400 cursor-pointer transition">Spiti Valley</li>
            <li className="hover:text-orange-400 cursor-pointer transition">Manali</li>
            <li className="hover:text-orange-400 cursor-pointer transition">Kasol</li>
          </ul>
        </div>

        {/* Contact + Social */}
        <div className="lift-hover">
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <p className="text-gray-400 text-sm">📧 travelgo@gmail.com</p>
          <p className="text-gray-400 text-sm mb-4">📞 +91 7833854173</p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4 flex-wrap">
            {socialLinks.map((item, index) => (
              <a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange-400 p-3 rounded-full hover:bg-white hover:text-black transition duration-300"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Newsletter */}
      <div className="max-w-4xl mx-auto mt-12 px-6 text-center">
        <h2 className="text-2xl font-semibold mb-3">Subscribe for Travel Updates ✈️</h2>
        <p className="text-gray-400 mb-4 text-sm">
          Get the latest travel deals, destinations and updates directly in your inbox.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 rounded-md text-black w-full sm:w-auto"
          />
          <button className="bg-orange-400 px-6 py-2 rounded-md hover:bg-orange-500 transition">
            Subscribe
          </button>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm px-4">
        © 2026 TravelGo. All Rights Reserved | Designed by You 🚀
      </div>
    </footer>
  );
};

export default Footer;