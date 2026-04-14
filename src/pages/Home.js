import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";

  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState({ gallery: [], bookings: [], destinations: [] });
  const [topDestinations, setTopDestinations] = useState([]);

  useEffect(() => {
    document.title = "TravelGO | Bike Tours & Mountain Trips";

    const description =
      "TravelGO provides professional bike tours and mountain travel experiences across top destinations like Leh Ladakh, Spiti Valley, Manali, and more. View gallery and book your next ride with confidence.";

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);

    const keywords =
      "travel website, bike tours, mountain trips, Leh Ladakh tour, Spiti Valley bike ride, adventure travel India";
    let keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (!keywordsMeta) {
      keywordsMeta = document.createElement("meta");
      keywordsMeta.setAttribute("name", "keywords");
      document.head.appendChild(keywordsMeta);
    }
    keywordsMeta.setAttribute("content", keywords);
    const fetchTopDestinations = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/destinations?limit=12`);
        if (!res.ok) throw new Error("Failed to load destinations");
        const data = await res.json();
        setTopDestinations(data);
      } catch (err) {
        console.error("Destination fetch error:", err.message);
      }
    };

    fetchTopDestinations();
  }, [API_BASE]);

  const handleSearch = async (e) => {
    e.preventDefault();
    const keyword = query.trim();
    setError("");
    setSearched(true);

    if (!keyword) {
      setResults({ gallery: [], bookings: [], destinations: [] });
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(
        `${API_BASE}/api/search?q=${encodeURIComponent(keyword)}`
      );
      if (!res.ok) throw new Error("Search request failed");
      const data = await res.json();
      setResults({
        gallery: data.gallery || [],
        bookings: data.bookings || [],
        destinations: data.destinations || [],
      });
    } catch (err) {
      setError(err.message || "Search error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="w-full min-h-screen bg-cover bg-center md:bg-fixed page-enter"
      style={{
        backgroundImage: "url('https://wallpaperaccess.com/full/526697.jpg')",
      }}
    >
      <section
        className="relative h-screen bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://wallpaperaccess.com/full/526697.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/55"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 sm:px-6">
          <h1 className="text-white text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
            Ride Beyond Limits
          </h1>
          <p className="text-gray-200 mt-4 max-w-2xl text-sm sm:text-base md:text-xl">
            Explore mountains, highways, and hidden destinations with your dream
            bike journey. Start your unforgettable adventure today.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2 max-w-4xl">
            <span className="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-white text-xs md:text-sm">
              Bike Travel
            </span>
            <span className="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-white text-xs md:text-sm">
              Mountain Trips
            </span>
            <span className="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-white text-xs md:text-sm">
              Adventure Tours
            </span>
            <span className="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-white text-xs md:text-sm">
              Leh Ladakh Tour
            </span>
            <span className="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-white text-xs md:text-sm">
              Spiti Valley Ride
            </span>
            <span className="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-white text-xs md:text-sm">
              Manali Bike Ride
            </span>
            <span className="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-white text-xs md:text-sm">
              Himalayan Road Trips
            </span>
          </div>
          <p className="text-yellow-400 mt-4 max-w-3xl text-sm sm:text-base md:text-xl">
            Happiness is a long ride with no Destinations
          </p>

          <div className="mt-8 flex w-full max-w-md sm:max-w-none flex-col sm:flex-row gap-3 sm:gap-4">
            <Link
              to="/destinations"
              className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full text-base sm:text-lg font-semibold shadow-lg transition duration-300"
            >
              Explore Trips
            </Link>
            <Link
              to="/gallery"
              className="w-full sm:w-auto border border-white text-white hover:bg-white hover:text-black px-6 py-3 rounded-full text-base sm:text-lg font-semibold transition duration-300"
            >
              View Gallery
            </Link>
          </div>

          <form
            onSubmit={handleSearch}
            className="mt-6 w-full max-w-2xl mx-auto bg-black/35 backdrop-blur-md rounded-2xl sm:rounded-full overflow-hidden flex flex-col sm:flex-row"
          >
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search destinations, gallery titles..."
              className="flex-1 px-5 py-3 bg-transparent outline-none text-white placeholder:text-white/70 text-sm sm:text-base"
            />
            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 font-semibold transition duration-300 w-full sm:w-auto"
              disabled={loading}
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </form>

          {searched && !loading && (
            <div className="mt-4 text-center text-white">
              {error && <p className="text-red-300">{error}</p>}
              {!error && results.gallery.length === 0 && results.bookings.length === 0 && results.destinations.length === 0 && query.trim() && (
                <p className="text-white/80">No results found for “{query.trim()}”.</p>
              )}
            </div>
          )}
        </div>
      </section>

      {searched && !loading && (results.gallery.length > 0 || results.bookings.length > 0 || results.destinations.length > 0) && (
        <section className="py-10 px-4 sm:px-6 md:px-16 bg-black/40 section-enter">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Search Results</h2>

            {results.gallery.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-orange-300 mb-3">Gallery</h3>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {results.gallery.map((item) => (
                    <div
                      key={item._id}
                      className="rounded-2xl overflow-hidden bg-white/10 border border-white/10 lift-hover"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-44 w-full object-cover"
                      />
                      <div className="p-4">
                        <p className="text-white font-semibold">{item.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {results.bookings.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-orange-300 mb-3">Bookings</h3>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {results.bookings.map((b) => (
                    <div
                      key={b._id}
                      className="rounded-2xl overflow-hidden bg-white/10 border border-white/10 lift-hover"
                    >
                      <div className="p-5">
                        <p className="text-white font-semibold">{b.destination}</p>
                        <p className="text-white/80 text-sm mt-1">Rider: {b.fullName}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {results.destinations.length > 0 && (
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-orange-300 mb-3">Top Destinations</h3>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {results.destinations.map((dest) => (
                    <div
                      key={dest._id}
                      className="rounded-2xl overflow-hidden bg-white/10 border border-white/10 lift-hover"
                    >
                      <img
                        src={dest.image}
                        alt={dest.name}
                        className="h-44 w-full object-cover"
                      />
                      <div className="p-4">
                        <p className="text-white font-semibold">{dest.name}</p>
                        <p className="text-white/75 text-sm mt-1">{dest.region}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <section
        className="py-16 px-4 sm:px-6 md:px-16 section-enter bg-cover bg-center bg-no-repeat md:bg-fixed"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.38), rgba(255,255,255,0.38)), url('https://thedreamridersgroup.com/pages/og/2025-07-23-6880997e885b6.webp')",
        }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
          Why Travel With Us?
        </h2>
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <span className="px-4 py-2 rounded-full bg-white/40 border border-white/60 text-gray-800 text-sm">
            Scenic Bike Routes
          </span>
          <span className="px-4 py-2 rounded-full bg-white/40 border border-white/60 text-gray-800 text-sm">
            Adventure Tours
          </span>
          <span className="px-4 py-2 rounded-full bg-white/40 border border-white/60 text-gray-800 text-sm">
            Long Road Trips
          </span>
          <span className="px-4 py-2 rounded-full bg-white/40 border border-white/60 text-gray-800 text-sm">
            Mountain Travel India
          </span>
          <span className="px-4 py-2 rounded-full bg-white/40 border border-white/60 text-gray-800 text-sm">
            Rider Support
          </span>
          <span className="px-4 py-2 rounded-full bg-white/40 border border-white/60 text-gray-800 text-sm">
            Route Planning
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/20 backdrop-blur-[2px] border border-white/50 rounded-2xl shadow-lg p-6 hover:scale-105 transition duration-300 lift-hover">
            <h3 className="text-2xl font-semibold text-orange-500 mb-3">
              Scenic Routes
            </h3>
            <p className="text-gray-600">
              Discover breathtaking bike routes through mountains, valleys, and
              scenic roads perfect for adventure lovers.
            </p>
          </div>

          <div className="bg-white/20 backdrop-blur-[2px] border border-white/50 rounded-2xl shadow-lg p-6 hover:scale-105 transition duration-300 lift-hover">
            <h3 className="text-2xl font-semibold text-orange-500 mb-3">
              Adventure Tours
            </h3>
            <p className="text-gray-600">
              Join thrilling road trips and guided bike tours crafted for riders
              who love freedom and exploration.
            </p>
          </div>

          <div className="bg-white/20 backdrop-blur-[2px] border border-white/50 rounded-2xl shadow-lg p-6 hover:scale-105 transition duration-300 lift-hover">
            <h3 className="text-2xl font-semibold text-orange-500 mb-3">
              Memorable Experience
            </h3>
            <p className="text-gray-600">
              Create unforgettable moments with friends, nature, and your bike
              on every journey you take.
            </p>
          </div>
        </div>
      </section>

      <section
        className="py-16 px-4 sm:px-6 md:px-16 section-enter bg-cover bg-center bg-no-repeat md:bg-fixed"
        style={{
          backgroundImage:
            "linear-gradient(rgba(243,244,246,0.38), rgba(243,244,246,0.38)), url('https://thedreamridersgroup.com/pages/og/2025-07-23-6880997e885b6.webp')",
        }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
          Popular Bike Destinations
        </h2>
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <span className="px-4 py-2 rounded-full bg-white/40 border border-white/60 text-gray-800 text-sm">
            Leh Ladakh Tours
          </span>
          <span className="px-4 py-2 rounded-full bg-white/40 border border-white/60 text-gray-800 text-sm">
            Spiti Valley Trips
          </span>
          <span className="px-4 py-2 rounded-full bg-white/40 border border-white/60 text-gray-800 text-sm">
            Manali Bike Tours
          </span>
          <span className="px-4 py-2 rounded-full bg-white/40 border border-white/60 text-gray-800 text-sm">
            Kashmir Mountain Rides
          </span>
          <span className="px-4 py-2 rounded-full bg-white/40 border border-white/60 text-gray-800 text-sm">
            Coastal Routes
          </span>
          <span className="px-4 py-2 rounded-full bg-white/40 border border-white/60 text-gray-800 text-sm">
            India Bike Destinations
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {topDestinations.map((destination) => (
            <div key={destination._id} className="rounded-2xl overflow-hidden shadow-lg bg-white lift-hover">
              <img
                src={destination.image}
                alt={destination.name}
                className="h-56 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-800">{destination.name}</h3>
                <p className="text-gray-600 mt-2">{destination.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 md:px-16 bg-white/95 section-enter">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
            Travel Smart, Ride Better
          </h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            Plan each journey with route clarity, weather awareness, and safety-first travel choices so every ride
            feels smooth, scenic, and stress-free.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-orange-50 to-white border border-orange-100 rounded-2xl p-6 shadow-md lift-hover">
              <h3 className="text-xl font-semibold text-orange-500 mb-2">Best Season Insights</h3>
              <p className="text-gray-600">
                Get better riding months for mountains, valleys, and long-road circuits before you start.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-2xl p-6 shadow-md lift-hover">
              <h3 className="text-xl font-semibold text-blue-600 mb-2">Route & Stay Planning</h3>
              <p className="text-gray-600">
                Balance adventure with comfort by planning fuel stops, stays, and key checkpoints in advance.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white border border-green-100 rounded-2xl p-6 shadow-md lift-hover">
              <h3 className="text-xl font-semibold text-green-600 mb-2">Safety First Travel</h3>
              <p className="text-gray-600">
                Focus on helmets, riding gear, and real-time weather updates for a safer and more enjoyable journey.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
