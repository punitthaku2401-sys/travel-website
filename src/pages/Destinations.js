import { useEffect, useState } from "react";
import Seo from "../components/Seo";

function Destinations() {
  const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDestinations = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/destinations?limit=15`);
        if (!res.ok) throw new Error("Failed to load destinations");
        const data = await res.json();
        setPlaces(data);
      } catch (err) {
        setError(err.message || "Error loading destinations");
      } finally {
        setLoading(false);
      }
    };

    loadDestinations();
  }, [API_BASE]);

  return (
    <div
      className="min-h-screen bg-cover bg-center py-12 px-6 page-enter"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200&auto=format&fit=crop')"
      }}
    >
      <Seo
        title="Top Destinations | TravelGO Bike Tours"
        description="Discover top Indian travel destinations for bike tours, mountain trips, and adventure rides. Browse destinations, routes, and trip ideas."
        keywords="top destinations, travel destinations India, bike tour destinations, adventure trip places"
      />
      <div className="min-h-screen bg-black bg-opacity-40">
        <div className="max-w-7xl mx-auto section-enter">
        <h1 className="text-4xl font-bold text-center text-white mb-4">
          Top Destinations
        </h1>
        <p className="text-center text-gray-200 mb-10 text-lg">
          Discover the most beautiful places for your next journey
        </p>

        {loading && <p className="text-center text-white">Loading destinations...</p>}
        {error && <p className="text-center text-red-300">{error}</p>}
        {!loading && !error && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {places.map((place) => (
            <div
              key={place._id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300 lift-hover"
            >
              <img
                src={place.image}
                alt={place.name}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-3">
                  {place.name}
                </h2>
                <p className="text-gray-600 mb-5">{place.description}</p>

                <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg">
                  {place.region}
                </button>
              </div>
            </div>
          ))}
        </div>
        )}
      </div>
      </div>
    </div>
  );
}

export default Destinations;