import { useEffect } from "react";

function Blog() {
  const regionGuides = [
    {
      title: "North East India Highlights",
      intro:
        "North East India is perfect for nature lovers who want green valleys, waterfalls, tribal culture, and peaceful roads.",
      places: [
        "Shillong, Meghalaya - cafes, viewpoints, and nearby Cherrapunji waterfalls",
        "Tawang, Arunachal Pradesh - monasteries, high-altitude lakes, mountain roads",
        "Kaziranga, Assam - wildlife safari and one-horned rhino experience",
        "Gangtok, Sikkim - clean city vibes, ropeway, and Nathula side trip",
      ],
      bestTime: "October to April",
    },
    {
      title: "Himachal Pradesh Must Visit Places",
      intro:
        "Himachal is ideal for mountain road trips, snow views, and adventure activities with budget and luxury options.",
      places: [
        "Manali - Solang Valley, Old Manali cafes, and adventure sports",
        "Kasol & Tosh - scenic riverside vibes and trekking routes",
        "Shimla - colonial charm, mall road, and family-friendly stays",
        "Spiti Valley - dramatic landscapes for riders and explorers",
      ],
      bestTime: "March to June and September to November",
    },
    {
      title: "South India Scenic Escapes",
      intro:
        "South India gives a mix of beaches, hill stations, forests, and heritage places with great food and smooth travel.",
      places: [
        "Munnar, Kerala - tea gardens, misty hills, and calm weather",
        "Coorg, Karnataka - coffee estates, waterfalls, and nature stays",
        "Ooty, Tamil Nadu - toy train route, gardens, and cool climate",
        "Hampi, Karnataka - historic ruins and unique rocky landscapes",
      ],
      bestTime: "October to March",
    },
    {
      title: "Uttarakhand Adventure & Spiritual Trails",
      intro:
        "Uttarakhand is great for mountain views, spiritual routes, trekking circuits, and peaceful weekend escapes.",
      places: [
        "Rishikesh - river rafting, yoga retreats, and Ganga aarti",
        "Auli - snow slopes, cable car views, and winter sports",
        "Nainital - lake boating, viewpoints, and family trips",
        "Mussoorie - hill-town charm, food streets, and short hikes",
      ],
      bestTime: "March to June and October to February",
    },
  ];

  const smartTips = [
    "Book stays and transport at least 2-3 weeks early during peak season.",
    "Keep weather-ready clothes: layers, raincoat, and comfortable shoes.",
    "Use light luggage and keep digital + physical ID copies.",
    "Check road conditions before hill journeys, especially in monsoon.",
    "Reserve 10-15% emergency buffer in your travel budget.",
  ];

  useEffect(() => {
    document.title = "India Travel Guide 2026 | North East, Himachal, South & Uttarakhand";

    const description =
      "Plan your perfect India trip with top places in North East, Himachal Pradesh, South India, and Uttarakhand. Includes budget tips, travel season, and smart user-friendly guidance.";
    const keywords =
      "India travel guide, North East India travel, Himachal Pradesh trip, South India tourism, Uttarakhand places, budget travel tips";

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);

    let keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (!keywordsMeta) {
      keywordsMeta = document.createElement("meta");
      keywordsMeta.setAttribute("name", "keywords");
      document.head.appendChild(keywordsMeta);
    }
    keywordsMeta.setAttribute("content", keywords);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 via-white to-slate-100 pt-24 pb-14 px-4 md:px-10">
      <div className="max-w-6xl mx-auto">
        <header className="bg-white rounded-3xl shadow-lg p-6 md:p-10 border border-slate-200">
          <span className="inline-block bg-orange-100 text-orange-600 font-semibold text-sm px-3 py-1 rounded-full mb-4">
            Featured Travel Blog 2026
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Ultimate India Travel Guide:
            <span className="text-orange-500"> North East, Himachal, South India & Uttarakhand</span>
          </h1>
          <p className="text-slate-600 mt-5 text-base md:text-lg max-w-4xl">
            User-friendly travel guide for students, couples, families, and bike riders.
            Discover famous places, best season, planning tips, and budget ideas to make your
            India trip smooth and memorable.
          </p>
          <img
            src="/manali.jpg"
            alt="Scenic mountains and road trip view in India"
            className="w-full h-64 md:h-[420px] object-cover rounded-2xl mt-8"
          />
        </header>

        <section className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h2 className="text-xl md:text-2xl font-bold text-slate-800">Quick Budget Snapshot</h2>
            <p className="text-slate-600 mt-3">
              Backpack-style India trip can be managed in <strong>Rs.12,000 to Rs.30,000</strong>
              depending on route, stay, and transport type.
            </p>
            <ul className="list-disc pl-5 mt-4 text-slate-700 space-y-2">
              <li>Budget stays: hostels and guest houses</li>
              <li>Transport mix: train + bus + shared cabs</li>
              <li>Food control: local cafes and meal plans</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h2 className="text-xl md:text-2xl font-bold text-slate-800">Who Is This Guide For?</h2>
            <ul className="list-disc pl-5 mt-4 text-slate-700 space-y-2">
              <li>First-time India travelers</li>
              <li>College students planning budget trips</li>
              <li>Friends and couples planning scenic escapes</li>
              <li>Bikers looking for mountain and long-route ideas</li>
            </ul>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">Top Region-Wise Places to Visit</h2>
          <div className="grid gap-6">
            {regionGuides.map((region) => (
              <article
                key={region.title}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8"
              >
                <h3 className="text-xl md:text-2xl font-bold text-slate-800">{region.title}</h3>
                <p className="text-slate-600 mt-3">{region.intro}</p>
                <p className="text-sm font-semibold text-orange-600 mt-4">
                  Best Time to Visit: {region.bestTime}
                </p>
                <ul className="list-disc pl-5 mt-4 text-slate-700 space-y-2">
                  {region.places.map((place) => (
                    <li key={place}>{place}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 bg-slate-900 text-white rounded-2xl p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold">Smart Travel Tips for Better Experience</h2>
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            {smartTips.map((tip) => (
              <p key={tip} className="bg-white/10 border border-white/20 rounded-xl px-4 py-3">
                {tip}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-10 bg-orange-50 border border-orange-200 rounded-2xl p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Final Travel Suggestion</h2>
          <p className="text-slate-700 mt-4 leading-7">
            If you want green valleys and culture, choose North East. For classic mountain adventure,
            go Himachal and Uttarakhand. For peaceful weather, greenery, beaches, and heritage mix,
            South India is an excellent option. Plan smart, travel safe, and keep your itinerary
            flexible for weather and road conditions.
          </p>
        </section>
      </div>
    </div>
  );
}

export default Blog;
