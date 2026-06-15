const AuthPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">Forever</h1>
          <p className="text-sm text-gray-400 mt-1">Sign in to your account</p>
        </div>

        {/* Card */}
        <div className="bg-white border border-gray-200 rounded-2xl px-8 py-10">

          {/* Tabs */}
          <div className="flex border border-gray-200 rounded-full p-1 mb-8">
            <button className="flex-1 text-sm font-medium py-2 rounded-full bg-gray-900 text-white transition-all">
              Sign In
            </button>
            <button className="flex-1 text-sm font-medium py-2 rounded-full text-gray-400 hover:text-gray-700 transition-all">
              Sign Up
            </button>
          </div>

          {/* Form */}
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-semibold tracking-widest text-gray-400 uppercase block mb-1.5">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 placeholder-gray-300 outline-none focus:border-gray-400 transition-all"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
                  Password
                </label>
                <a href="#" className="text-xs text-gray-400 hover:text-gray-700 underline underline-offset-2 transition-colors">
                  Forgot password?
                </a>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 placeholder-gray-300 outline-none focus:border-gray-400 transition-all"
              />
            </div>

            <button className="w-full bg-gray-900 text-white text-sm font-medium py-3 rounded-full hover:bg-gray-700 transition-all mt-2">
              Sign In
            </button>
          </div>

        </div>

        {/* Footer note */}
        <p className="text-center text-xs text-gray-400 mt-6">
          By continuing, you agree to our{' '}
          <a href="#" className="underline underline-offset-2 hover:text-gray-700 transition-colors">Terms</a>
          {' '}and{' '}
          <a href="#" className="underline underline-offset-2 hover:text-gray-700 transition-colors">Privacy Policy</a>.
        </p>

      </div>
    </div>
  )
}

export default AuthPage