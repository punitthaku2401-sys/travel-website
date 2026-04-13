function Signup() {
  return (
    <div
      className="min-h-screen bg-cover bg-center page-enter"
      style={{
        backgroundImage:
          "url('https://thedreamridersgroup.com/pages/og/2025-07-23-6880997e885b6.webp')",
      }}
    >
      <div className="min-h-screen bg-black/10 flex items-center justify-center px-6 py-12">
        <div className="max-w-6xl w-full grid gap-12 lg:grid-cols-[1.2fr_1fr] section-enter">
          <div className="rounded-3xl bg-white/10 border border-white/10 p-10 text-white backdrop-blur-md shadow-2xl lift-hover">
            <h1 className="text-4xl font-bold mb-4">Ride. Explore. Live.</h1>
            <p className="text-lg text-white/80 max-w-lg">
              Join our bike travel community and discover thrilling road trips,
              mountain rides, and unforgettable adventures.
              </p>
            <p className="text-lg text-white/80 max-w-lg">
              Every step is a story, every ride is a new chapter.
            </p>
            
          </div>

          <div className="w-full max-w-md bg-white/20 border border-white/20 shadow-2xl rounded-3xl p-10 backdrop-blur-md lift-hover">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-2 drop-shadow-[0_1px_2px_rgba(255,255,255,0.25)]">
              Create Account
            </h2>
            <p className="text-center text-gray-800 mb-8">
              Start your biking journey with us
            </p>

            <form className="space-y-5">
              <div>
                <label className="block text-gray-800 mb-2">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 border border-white/30 bg-white/60 text-gray-900 placeholder:text-gray-600 rounded-xl outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              <div>
                <label className="block text-gray-800 mb-2">Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 border border-white/30 bg-white/60 text-gray-900 placeholder:text-gray-600 rounded-xl outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              <div>
                <label className="block text-gray-800 mb-2">Password</label>
                <input
                  type="password"
                  placeholder="Create password"
                  className="w-full px-4 py-3 border border-white/30 bg-white/60 text-gray-900 placeholder:text-gray-600 rounded-xl outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              <div>
                <label className="block text-gray-800 mb-2">Confirm Password</label>
                <input
                  type="password"
                  placeholder="Confirm password"
                  className="w-full px-4 py-3 border border-white/30 bg-white/60 text-gray-900 placeholder:text-gray-600 rounded-xl outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-white/70 hover:bg-white/80 text-gray-900 py-3 rounded-xl font-semibold transition"
              >
                Sign Up
              </button>
            </form>

            <p className="text-center text-gray-800 mt-6">
              Already have an account?{' '}
              <span className="text-gray-900 font-semibold cursor-pointer">
                Login
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;