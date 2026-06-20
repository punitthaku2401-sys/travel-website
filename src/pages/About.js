import React from "react";
import Seo from "../components/Seo";

const About = () => {
  return (
    <div className="bg-gray-950 text-white min-h-screen page-enter">
      <Seo
        title="About TravelGO | Bike Tours & Adventure Travel"
        description="Learn about TravelGO's mission to deliver unforgettable bike tours, mountain rides, and adventure travel experiences across India."
        keywords="about travelgo, bike travel company, adventure tour operator, travel adventure India"
      />
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=80"
          alt="Bike Travel"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/65"></div>

        <div className="relative z-10 text-center px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            About <span className="text-orange-500">Bike Travel</span>
          </h1>
          <p className="mt-4 text-gray-200 max-w-2xl mx-auto text-base md:text-lg">
            We create unforgettable bike journeys for riders who love freedom,
            adventure, mountains, and the thrill of open roads.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 section-enter">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1516822003754-cca485356ecb?auto=format&fit=crop&w=1000&q=80"
              alt="Travel Riders"
              className="rounded-3xl shadow-2xl w-full h-[420px] object-cover"
            />
          </div>

          <div>
            <p className="text-orange-500 font-semibold uppercase tracking-[3px] mb-3">
              Who We Are
            </p>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
              Passionate Riders. Real Road Adventures.
            </h2>
            <p className="text-gray-300 leading-7 mb-4">
              Bike Travel is more than just a travel platform. We are a
              community of explorers, road lovers, and adventure seekers who
              believe every journey should be exciting, safe, and memorable.
            </p>
            <p className="text-gray-300 leading-7 mb-4">
              From mountain roads to hidden valleys, from sunrise rides to long
              highway escapes, we help riders discover the best destinations and
              experiences on two wheels.
            </p>
            <p className="text-gray-300 leading-7">
              Our mission is simple — to inspire people to ride more, explore
              deeper, and create stories that stay forever.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-900 py-16 px-6 md:px-12 section-enter">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-orange-500 font-semibold uppercase tracking-[3px] mb-2">
              Why Choose Us
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              We Make Every Ride Special
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800 rounded-3xl p-8 shadow-lg hover:-translate-y-2 transition duration-300 lift-hover">
              <div className="text-4xl mb-4">🏍️</div>
              <h3 className="text-2xl font-semibold mb-3 text-orange-400">
                Expert Trip Planning
              </h3>
              <p className="text-gray-300 leading-7">
                We design routes and journeys that match the spirit of real bike
                travel, adventure, and comfort.
              </p>
            </div>

            <div className="bg-gray-800 rounded-3xl p-8 shadow-lg hover:-translate-y-2 transition duration-300 lift-hover">
              <div className="text-4xl mb-4">⛰️</div>
              <h3 className="text-2xl font-semibold mb-3 text-orange-400">
                Amazing Destinations
              </h3>
              <p className="text-gray-300 leading-7">
                Discover breathtaking mountain passes, hidden roads, scenic
                highways, and unforgettable views.
              </p>
            </div>

            <div className="bg-gray-800 rounded-3xl p-8 shadow-lg hover:-translate-y-2 transition duration-300 lift-hover">
              <div className="text-4xl mb-4">🔥</div>
              <h3 className="text-2xl font-semibold mb-3 text-orange-400">
                Memorable Experience
              </h3>
              <p className="text-gray-300 leading-7">
                Every ride becomes a story with perfect planning, beautiful
                routes, and moments worth remembering forever.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 md:px-12 section-enter">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="bg-gray-900 rounded-2xl p-8 shadow-lg lift-hover">
            <h3 className="text-3xl md:text-4xl font-bold text-orange-500">50+</h3>
            <p className="mt-2 text-gray-300">Adventure Routes</p>
          </div>

          <div className="bg-gray-900 rounded-2xl p-8 shadow-lg lift-hover">
            <h3 className="text-3xl md:text-4xl font-bold text-orange-500">10K+</h3>
            <p className="mt-2 text-gray-300">Happy Riders</p>
          </div>

          <div className="bg-gray-900 rounded-2xl p-8 shadow-lg lift-hover">
            <h3 className="text-3xl md:text-4xl font-bold text-orange-500">100+</h3>
            <p className="mt-2 text-gray-300">Travel Stories</p>
          </div>

          <div className="bg-gray-900 rounded-2xl p-8 shadow-lg lift-hover">
            <h3 className="text-3xl md:text-4xl font-bold text-orange-500">24/7</h3>
            <p className="mt-2 text-gray-300">Support</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-12 pb-20">
        <div className="max-w-6xl mx-auto bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-10 md:p-14 text-center shadow-2xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Start Your Next Bike Adventure With Us
          </h2>
          <p className="text-white/90 max-w-2xl mx-auto mb-8 text-base md:text-lg">
            Ride through the most beautiful roads, explore new destinations, and
            make every mile unforgettable.
          </p>
          <button className="bg-white text-black font-semibold px-8 py-3 rounded-full hover:scale-105 transition duration-300">
            Explore Trips
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;