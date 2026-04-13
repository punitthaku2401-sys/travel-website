function Destinations() {
  const places = [
    {
      name: "Manali",
      image:
        "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop",
      desc: "Snowy mountains, cool weather, and beautiful valleys for adventure lovers.",
    },
    {
      name: "Goa",
      image:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1200&auto=format&fit=crop",
      desc: "Enjoy beaches, nightlife, water sports, and relaxing sunsets.",
    },
    {
      name: "Jaipur",
      image:
        "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop",
      desc: "Explore royal palaces, forts, culture, and traditional food.",
    },
    {
      name: "Kashmir",
      image:
        "https://assets.cntraveller.in/photos/60ba1148a1a415b43b10b8a0/master/pass/Getaways-Lead.jpg",
      desc: "Heaven on earth with lakes, gardens, mountains, and scenic beauty.",
    },
    {
      name: "Ladakh",
      image:
        "https://www.tourmyindia.com/socialimg/hunder-sand-dunes-ladakh.jpg",
      desc: "Perfect destination for bikers, high passes, and thrilling road trips.",
    },
    {
      name: "Kerala",
      image:
        "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop",
      desc: "Backwaters, greenery, houseboats, and peaceful travel experience.",
    },
  ];

  return (
    <div
      className="min-h-screen bg-cover bg-center py-12 px-6 page-enter"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200&auto=format&fit=crop')"
      }}
    >
      <div className="min-h-screen bg-black bg-opacity-40">
        <div className="max-w-7xl mx-auto section-enter">
        <h1 className="text-4xl font-bold text-center text-white mb-4">
          Top Destinations
        </h1>
        <p className="text-center text-gray-200 mb-10 text-lg">
          Discover the most beautiful places for your next journey
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {places.map((place, index) => (
            <div
              key={index}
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
                <p className="text-gray-600 mb-5">{place.desc}</p>

                <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg">
                  Explore More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}

export default Destinations;