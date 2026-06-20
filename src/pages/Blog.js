import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { FaClock, FaMapMarkerAlt, FaRoute, FaCompass } from 'react-icons/fa';
import { MdTwoWheeler } from 'react-icons/md';

const featuredPosts = [
  {
    id: 1,
    title: 'Manali to Leh: The Ultimate Himalayan Bike Route',
    excerpt: 'Cross Rohtang Pass, ride through barren moonscapes, and reach Leh with the best seasonal tips.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80',
    category: 'Bike Routes',
    readTime: '8 min read',
    tag: 'Himalaya',
  },
  {
    id: 2,
    title: 'Spiti Valley Road Trip Guide for First-Timers',
    excerpt: 'Plan fuel stops, altitude acclimatization, and the safest window for Spiti adventures.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    category: 'Adventure',
    readTime: '6 min read',
    tag: 'Spiti',
  },
  {
    id: 3,
    title: 'Budget Travel Across India: Smart Planning Tips',
    excerpt: 'Stretch your budget with local stays, shared rides, and off-season travel windows.',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80',
    category: 'Planning',
    readTime: '5 min read',
    tag: 'Budget',
  },
];

const regionGuides = [
  {
    title: 'North East India',
    subtitle: 'Green valleys & tribal culture',
    intro: 'Perfect for nature lovers who want waterfalls, peaceful roads, and rich local culture.',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80',
    places: ['Shillong & Cherrapunji', 'Tawang monasteries', 'Kaziranga safari', 'Gangtok & Nathula'],
    bestTime: 'Oct – Apr',
    color: 'from-emerald-600/80 to-emerald-900/90',
  },
  {
    title: 'Himachal Pradesh',
    subtitle: 'Mountains & bike trails',
    intro: 'Ideal for mountain road trips, snow views, and adventure with budget and luxury options.',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80',
    places: ['Manali & Solang', 'Kasol & Tosh', 'Shimla mall road', 'Spiti Valley'],
    bestTime: 'Mar – Jun, Sep – Nov',
    color: 'from-sky-600/80 to-slate-900/90',
  },
  {
    title: 'South India',
    subtitle: 'Beaches, hills & heritage',
    intro: 'A mix of beaches, hill stations, forests, and heritage with great food and smooth travel.',
    image: 'https://images.unsplash.com/photo-1593693397692-3c4e2ae4c79e?auto=format&fit=crop&w=900&q=80',
    places: ['Munnar tea gardens', 'Coorg coffee estates', 'Ooty toy train', 'Hampi ruins'],
    bestTime: 'Oct – Mar',
    color: 'from-amber-600/80 to-orange-900/90',
  },
  {
    title: 'Uttarakhand',
    subtitle: 'Spiritual & adventure trails',
    intro: 'Mountain views, trekking circuits, river rafting, and peaceful weekend escapes.',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80',
    places: ['Rishikesh rafting', 'Auli snow slopes', 'Nainital lake', 'Mussoorie hikes'],
    bestTime: 'Mar – Jun, Oct – Feb',
    color: 'from-violet-600/80 to-slate-900/90',
  },
];

const smartTips = [
  { icon: '🎒', title: 'Pack light', text: 'Layers, raincoat, and comfortable riding shoes for changing weather.' },
  { icon: '📅', title: 'Book early', text: 'Reserve stays and transport 2–3 weeks ahead during peak season.' },
  { icon: '🛣️', title: 'Check roads', text: 'Verify hill road conditions before monsoon or winter journeys.' },
  { icon: '💳', title: 'Emergency buffer', text: 'Keep 10–15% extra budget for unexpected stops or repairs.' },
  { icon: '📱', title: 'Stay connected', text: 'Share live location with family on long remote routes.' },
];

const categories = ['All', 'Bike Routes', 'Adventure', 'Planning', 'Budget'];

function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts =
    activeCategory === 'All'
      ? featuredPosts
      : featuredPosts.filter((post) => post.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-950 page-enter">
      <Seo
        title="Travel Blog | Bike Routes, Guides & India Travel Tips | TravelGO"
        description="Explore India travel guides for North East, Himachal, South India and Uttarakhand. Bike routes, budget tips, and adventure planning from TravelGO."
        keywords="India travel blog, bike routes, Himachal trip, Leh Ladakh guide, travel tips India"
        image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80"
      />

      {/* Hero */}
      <section
        className="relative min-h-[70vh] flex items-end pt-4 pb-16 px-4 sm:px-6"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(2,6,23,0.4), rgba(2,6,23,0.95)), url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-6xl mx-auto w-full">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            <FaCompass className="text-sm" /> Travel Journal
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight max-w-4xl">
            Stories, routes & guides for your next adventure
          </h1>
          <p className="mt-5 text-lg text-slate-300 max-w-2xl leading-relaxed">
            From Himalayan bike trails to budget-friendly getaways — plan smarter trips with region-wise guides and rider-tested advice.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-400 transition shadow-lg shadow-orange-900/30"
            >
              <FaMapMarkerAlt /> Explore Destinations
            </Link>
            <Link
              to="/booknow"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white hover:bg-white/20 transition backdrop-blur-sm"
            >
              <MdTwoWheeler /> Book a Ride
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-16">
        {/* Featured route card */}
        <section className="relative -mt-20 z-10 rounded-[32px] border border-white/10 bg-slate-900/90 backdrop-blur-xl p-6 md:p-8 shadow-2xl">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-orange-400 font-semibold">Featured Route</p>
              <h2 className="mt-2 text-2xl md:text-3xl font-bold text-white">Manali → Leh via scenic mountain passes</h2>
              <p className="mt-3 text-slate-400 leading-7">
                Experience high-altitude landscapes, cultural stops, and safe travel planning on one of India&apos;s most iconic bike journeys.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-slate-800/80 border border-white/10 p-4">
                <FaRoute className="text-orange-400 text-xl" />
                <p className="mt-2 text-xs text-slate-500 uppercase">Distance</p>
                <p className="text-white font-bold">473 km</p>
              </div>
              <div className="rounded-2xl bg-slate-800/80 border border-white/10 p-4">
                <FaClock className="text-emerald-400 text-xl" />
                <p className="mt-2 text-xs text-slate-500 uppercase">Best Season</p>
                <p className="text-white font-bold">Jun – Sep</p>
              </div>
            </div>
          </div>
        </section>

        {/* Category filter + featured posts */}
        <section>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white">Latest from the road</h2>
              <p className="text-slate-400 mt-1">Handpicked guides for riders and explorers</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    activeCategory === cat
                      ? 'bg-orange-500 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="group rounded-[28px] overflow-hidden border border-white/10 bg-slate-900 hover:border-orange-500/30 transition-all duration-300 lift-hover"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-orange-500/90 px-3 py-1 text-xs font-semibold text-white">
                    {post.category}
                  </span>
                  <span className="absolute bottom-4 right-4 text-xs text-slate-300 flex items-center gap-1">
                    <FaClock className="text-orange-400" /> {post.readTime}
                  </span>
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">{post.tag}</span>
                  <h3 className="mt-2 text-lg font-bold text-white group-hover:text-orange-300 transition line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-400 leading-6 line-clamp-3">{post.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Planning logic */}
        <section className="rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-white text-center">How to plan like a pro traveler</h2>
          <p className="text-slate-400 text-center mt-2 max-w-xl mx-auto">Three simple steps before every trip</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { step: '01', title: 'Plan', desc: 'Pick your region, season, and daily distance before you start.', color: 'text-emerald-400' },
              { step: '02', title: 'Prepare', desc: 'Pack light, backup documents, offline maps, and emergency contacts.', color: 'text-orange-400' },
              { step: '03', title: 'Protect', desc: 'Stay visible, share location, and follow local safety advice.', color: 'text-sky-400' },
            ].map((item) => (
              <div key={item.step} className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
                <span className={`text-4xl font-black ${item.color} opacity-80`}>{item.step}</span>
                <h3 className="mt-3 text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-slate-400 text-sm leading-6">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Region guides with images */}
        <section>
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white">Region-wise travel picks</h2>
            <p className="text-slate-400 mt-2">Top destinations, best seasons, and must-do experiences</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {regionGuides.map((region) => (
              <article
                key={region.title}
                className="group relative rounded-[28px] overflow-hidden min-h-[320px] border border-white/10 lift-hover"
              >
                <img
                  src={region.image}
                  alt={region.title}
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${region.color}`} />
                <div className="relative h-full flex flex-col justify-end p-6 md:p-8">
                  <span className="inline-flex w-fit rounded-full bg-white/20 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-white">
                    Best: {region.bestTime}
                  </span>
                  <h3 className="mt-3 text-2xl font-bold text-white">{region.title}</h3>
                  <p className="text-orange-200 text-sm font-medium">{region.subtitle}</p>
                  <p className="mt-2 text-slate-200 text-sm leading-6">{region.intro}</p>
                  <ul className="mt-4 grid grid-cols-2 gap-2">
                    {region.places.map((place) => (
                      <li key={place} className="rounded-xl bg-black/30 backdrop-blur-sm px-3 py-2 text-xs text-white/90">
                        {place}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Smart tips */}
        <section className="rounded-[32px] bg-gradient-to-r from-emerald-950 to-slate-950 border border-emerald-800/30 p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-bold text-white">Smart travel tips</h2>
          <p className="text-slate-400 mt-2">Small habits that make trips safer and smoother</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {smartTips.map((tip) => (
              <div key={tip.title} className="rounded-2xl bg-white/5 border border-white/10 p-5 flex gap-4">
                <span className="text-2xl">{tip.icon}</span>
                <div>
                  <h3 className="font-semibold text-white">{tip.title}</h3>
                  <p className="mt-1 text-sm text-slate-400 leading-6">{tip.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section
          className="rounded-[32px] overflow-hidden relative p-8 md:p-12 text-center"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15,23,42,0.85), rgba(15,23,42,0.85)), url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white">Ready to turn plans into journeys?</h2>
          <p className="mt-3 text-slate-300 max-w-lg mx-auto">
            Browse destinations, pick your route, and book your next bike adventure with TravelGO.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link to="/destinations" className="rounded-full bg-orange-500 px-8 py-3 font-semibold text-white hover:bg-orange-400 transition">
              View All Destinations
            </Link>
            <Link to="/contact" className="rounded-full border border-white/30 px-8 py-3 font-semibold text-white hover:bg-white/10 transition">
              Ask Our Team
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Blog;
