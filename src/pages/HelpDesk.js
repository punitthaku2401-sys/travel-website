import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import {
  FaWhatsapp,
  FaPhone,
  FaMapMarkedAlt,
  FaQuestionCircle,
  FaCreditCard,
  FaShieldAlt,
  FaMotorcycle,
  FaChevronDown,
  FaHeadset,
  FaLifeRing,
} from 'react-icons/fa';

const supportCategories = [
  {
    icon: FaMotorcycle,
    title: 'Booking Help',
    desc: 'Modify dates, bike type, or check booking status.',
    action: 'Booking queries',
    color: 'from-orange-500/20 to-orange-600/5 border-orange-500/30',
    iconColor: 'text-orange-400',
  },
  {
    icon: FaCreditCard,
    title: 'Payment & Refunds',
    desc: 'UPI, card payments, COD status, and refund timelines.',
    action: 'Payment help',
    color: 'from-emerald-500/20 to-emerald-600/5 border-emerald-500/30',
    iconColor: 'text-emerald-400',
  },
  {
    icon: FaShieldAlt,
    title: 'Travel Safety',
    desc: 'Route guidance, weather alerts, and on-road assistance.',
    action: 'Safety support',
    color: 'from-sky-500/20 to-sky-600/5 border-sky-500/30',
    iconColor: 'text-sky-400',
  },
  {
    icon: FaLifeRing,
    title: 'Emergency',
    desc: 'Urgent help — share location and get immediate response.',
    action: 'Emergency',
    color: 'from-red-500/20 to-red-600/5 border-red-500/30',
    iconColor: 'text-red-400',
  },
];

const faqs = [
  {
    category: 'Booking',
    q: 'How do I book a bike tour on TravelGO?',
    a: 'Create an account, go to Book Now, fill in your trip details (destination, dates, bike type), and complete payment via UPI/Card or choose Cash on Delivery. Your booking appears instantly on the Dashboard.',
  },
  {
    category: 'Booking',
    q: 'Can I cancel or modify my booking?',
    a: 'Yes. Open your Dashboard, find the booking, and use Cancel. For date or destination changes, contact our support team on WhatsApp at least 48 hours before your trip start date.',
  },
  {
    category: 'Payment',
    q: 'Which payment methods are accepted?',
    a: 'We accept UPI and Card payments through Razorpay (instant confirmation), and Cash on Delivery (COD) where payment status stays pending until trip completion.',
  },
  {
    category: 'Payment',
    q: 'Is my online payment secure?',
    a: 'Yes. All online payments are processed through Razorpay with encrypted transactions. We never store your card or UPI credentials on our servers.',
  },
  {
    category: 'Travel',
    q: 'What should I pack for a Himalayan bike trip?',
    a: 'Pack layered clothing, rain gear, riding gloves, sunscreen, basic first-aid, valid ID, and keep digital copies of documents. Check our Blog for region-specific packing lists.',
  },
  {
    category: 'Travel',
    q: 'What is the best season for Leh Ladakh rides?',
    a: 'June to September is ideal when mountain passes are open. Avoid monsoon for Spiti routes and check road status before departure.',
  },
  {
    category: 'Emergency',
    q: 'What if I need help during my trip?',
    a: 'Use the "Share Location Now" button below to send your live location via WhatsApp, or call our emergency line. Our team responds 24/7 for active bookings.',
  },
];

const WHATSAPP = '917833854173';
const whatsappMsg = (text) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

function HelpDesk() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredFaqs =
    activeFilter === 'All' ? faqs : faqs.filter((f) => f.category === activeFilter);

  const toggleFaq = (index) => setOpenFaq(openFaq === index ? null : index);

  return (
    <div className="min-h-screen bg-slate-950 page-enter">
      <Seo
        title="Help Desk | 24/7 Travel Support | TravelGO"
        description="Get booking help, payment support, travel safety guidance, and emergency assistance from TravelGO. WhatsApp and phone support available."
        keywords="travel help desk, booking support, emergency travel help, TravelGO support"
        image="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80"
      />

      {/* Hero */}
      <section
        className="relative pt-4 pb-20 px-4 sm:px-6"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(2,6,23,0.5), rgba(2,6,23,1)), url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1800&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            <FaHeadset /> TravelGO Support
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold text-white">
            We&apos;re here on every mile of your journey
          </h1>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Booking questions, payment help, route guidance, or emergency support — our travel team is ready to assist you before, during, and after your trip.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={whatsappMsg('I need emergency help at my current location. Please respond immediately.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-8 py-3.5 font-semibold text-slate-950 hover:bg-emerald-400 transition shadow-lg shadow-emerald-900/40"
            >
              <FaMapMarkedAlt /> Share Location Now
            </a>
            <a
              href="tel:+917833854173"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-3.5 font-semibold text-white hover:bg-white/20 transition backdrop-blur-sm"
            >
              <FaPhone /> Call Emergency Line
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-16">
        {/* Support categories */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">How can we help you?</h2>
          <p className="text-slate-400 mb-8">Choose a category or browse FAQs below</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {supportCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <a
                  key={cat.title}
                  href={whatsappMsg(`Hello TravelGO, I need help with: ${cat.action}`)}
                  target="_blank"
                  rel="noreferrer"
                  className={`rounded-[24px] border bg-gradient-to-br p-6 transition hover:scale-[1.02] ${cat.color}`}
                >
                  <Icon className={`text-2xl ${cat.iconColor}`} />
                  <h3 className="mt-4 font-bold text-white">{cat.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-6">{cat.desc}</p>
                  <span className="mt-4 inline-block text-xs font-semibold text-orange-400 uppercase tracking-wider">
                    Chat on WhatsApp →
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        {/* Help flow */}
        <section className="rounded-[32px] border border-white/10 bg-slate-900/80 p-8 md:p-10">
          <h2 className="text-2xl font-bold text-white text-center">Quick support flow</h2>
          <p className="text-slate-400 text-center mt-2 text-sm">Follow these steps for fastest resolution</p>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {[
              { step: '1', title: 'Describe issue', text: 'Tell us your booking ID or trip details' },
              { step: '2', title: 'Choose channel', text: 'WhatsApp for quick chat, phone for urgent help' },
              { step: '3', title: 'Get guidance', text: 'Our agent shares steps or route advice' },
              { step: '4', title: 'Resolved', text: 'Confirmation sent — check Dashboard for updates' },
            ].map((item, i) => (
              <div key={item.step} className="relative text-center">
                {i < 3 && (
                  <div className="hidden md:block absolute top-6 left-[60%] w-[80%] h-px bg-gradient-to-r from-orange-500/50 to-transparent" />
                )}
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-lg font-bold text-white shadow-lg shadow-orange-900/30">
                  {item.step}
                </div>
                <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
                <FaQuestionCircle className="text-orange-400" /> Frequently Asked Questions
              </h2>
              <p className="text-slate-400 mt-1">Common questions from travelers like you</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['All', 'Booking', 'Payment', 'Travel', 'Emergency'].map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter);
                    setOpenFaq(null);
                  }}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    activeFilter === filter
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-white border border-white/10'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredFaqs.map((faq, index) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-white/10 bg-slate-900/60 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-white/5 transition"
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-400">
                      {faq.category}
                    </span>
                    <span className="font-medium text-white">{faq.q}</span>
                  </div>
                  <FaChevronDown
                    className={`text-slate-400 shrink-0 transition-transform ${openFaq === index ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-5 text-slate-400 text-sm leading-7 border-t border-white/5 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Contact cards */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[28px] border border-emerald-500/30 bg-gradient-to-br from-emerald-950/80 to-slate-950 p-8">
            <FaWhatsapp className="text-4xl text-emerald-400" />
            <h3 className="mt-4 text-xl font-bold text-white">WhatsApp Support</h3>
            <p className="mt-2 text-slate-400 text-sm leading-6">
              Fastest way to reach us. Share screenshots, location, or booking details instantly.
            </p>
            <p className="mt-4 text-2xl font-bold text-white">+91 78338 54173</p>
            <a
              href={whatsappMsg('Hello TravelGO team, I need help with my booking or travel plans.')}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-400 transition"
            >
              <FaWhatsapp /> Chat on WhatsApp
            </a>
          </div>

          <div className="rounded-[28px] border border-orange-500/30 bg-gradient-to-br from-orange-950/40 to-slate-950 p-8">
            <FaPhone className="text-4xl text-orange-400" />
            <h3 className="mt-4 text-xl font-bold text-white">Phone Support</h3>
            <p className="mt-2 text-slate-400 text-sm leading-6">
              For urgent on-road assistance or emergency situations during active trips.
            </p>
            <p className="mt-4 text-2xl font-bold text-white">+91 78338 54173</p>
            <a
              href="tel:+917833854173"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-400 transition"
            >
              <FaPhone /> Call Now
            </a>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="rounded-[32px] border border-white/10 bg-slate-900 p-8 text-center">
          <p className="text-slate-400">Still need help?</p>
          <h2 className="mt-2 text-xl font-bold text-white">Send us a detailed message</h2>
          <p className="mt-2 text-sm text-slate-500 max-w-md mx-auto">
            Use our contact form for non-urgent queries, feedback, or partnership requests.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-block rounded-full border border-white/25 px-8 py-3 font-semibold text-white hover:bg-white/10 transition"
          >
            Go to Contact Page
          </Link>
        </section>
      </div>
    </div>
  );
}

export default HelpDesk;
