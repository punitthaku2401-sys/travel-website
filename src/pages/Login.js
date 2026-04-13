

const Login = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center px-4 page-enter"
      style={{
        backgroundImage:
          "url('https://freerangestock.com/sample/171249/mystical-mountain-valley-with-cloudy-skies.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 w-full max-w-md section-enter">
        <div className="backdrop-blur-md bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8 text-white lift-hover">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-orange-400 mb-2">
              Travel Login
            </h1>
            <p className="text-gray-200 text-sm">
              Start your next bike journey with us
            </p>
          </div>

          <form className="space-y-5">
            <div>
              <label className="block mb-2 text-sm font-medium">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/20 placeholder-gray-300 text-white outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/20 placeholder-gray-300 text-white outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="accent-orange-400" />
                Remember me
              </label>
              <a href="/" className="text-orange-300 hover:text-orange-400">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-400 hover:bg-orange-500 text-white font-semibold py-3 rounded-xl transition duration-300 shadow-lg"
            >
              Login
            </button>

            <p className="text-center text-sm text-gray-200">
              Don&apos;t have an account?{" "}
              <a href="/" className="text-orange-300 hover:text-orange-400 font-medium">
                Sign Up
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;