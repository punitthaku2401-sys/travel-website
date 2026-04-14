import { useEffect } from "react";

function Contact() {
  useEffect(() => {
    const keywords =
      "contact travel website, bike trip booking support, travel help, tour enquiry, adventure ride contact";
    let keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (!keywordsMeta) {
      keywordsMeta = document.createElement("meta");
      keywordsMeta.setAttribute("name", "keywords");
      document.head.appendChild(keywordsMeta);
    }
    keywordsMeta.setAttribute("content", keywords);
  }, []);

  return (
    <div
      className="min-h-screen bg-cover bg-center page-enter"
      style={{
        backgroundImage: "url('https://plus.unsplash.com/premium_photo-1675147924852-69f8060a9acc?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000')"
      }}
    >
      <div className="min-h-screen bg-black/35 flex items-center justify-center pt-20">
        <div className="max-w-2xl w-full mx-auto py-10 sm:py-12 px-4 section-enter">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">Contact Us</h1>
        <p className="text-white/90 mb-8 text-sm md:text-base">
          Bike trip booking, travel support and contact help for your next ride. Use this contact form for any
          bike tour questions, travel website support or Contact Us details.
        </p>
        <form className="bg-white/30 backdrop-blur-md border border-white/40 p-5 sm:p-8 md:p-10 rounded-2xl shadow-xl lift-hover">
          <div className="mb-4">
            <label className="block text-gray-800 font-bold text-base sm:text-lg mb-2">Name</label>
            <input
              type="text"
              className="w-full px-4 sm:px-5 py-3 text-base sm:text-lg border border-white/60 bg-white/30 text-gray-900 placeholder:text-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
              placeholder="Your name"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-800 font-bold text-base sm:text-lg mb-2">Email</label>
            <input
              type="email"
              className="w-full px-4 sm:px-5 py-3 text-base sm:text-lg border border-white/60 bg-white/30 text-gray-900 placeholder:text-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
              placeholder="Your email"
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-800 font-bold text-base sm:text-lg mb-2">Message</label>
            <textarea
              className="w-full px-4 sm:px-5 py-3 text-base sm:text-lg border border-white/60 bg-white/30 text-gray-900 placeholder:text-gray-700 rounded-lg focus:outline-none focus:border-blue-500 h-36 sm:h-44"
              placeholder="Your message"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white font-bold text-base sm:text-lg py-3 px-4 rounded-lg hover:bg-blue-600"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
    </div>
  );
}

export default Contact;
