import React, { useState } from 'react'
import logo from '../assets/3414f02e-7cd0-4f26-8bfc-8ba90db0a606.png'


export default function SignupPage({ navigate }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [agencyName, setAgencyName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // auth logic will go here later
  }

  return (
    <div className="bg-[#050d18] flex flex-col items-center justify-center min-h-screen px-4">

      <div className="w-full max-w-md flex flex-col items-center">

        {/* Logo */}
        {/* Logo */}
        <div className="bg-[#0f1117] border border-gray-800 p-3 rounded-2xl flex items-center justify-center mt-12 mb-6">
  <img
    src={logo}
    alt="Solobotagency Logo"
    className="w-16 h-16 rounded-xl object-contain"
  />
</div>

        {/* Title */}
        <h1 className="text-white font-bold text-2xl mb-8">
          Join the Digital Workforce
        </h1>

        {/* Form */}
        <div className="w-full flex flex-col gap-4">

          {/* Email */}
          <div className="flex flex-col gap-1">
            <label className="text-white text-sm font-medium">Email</label>
            <input
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#0f1117] border border-gray-700 text-white text-sm rounded-lg px-4 py-3 outline-none focus:border-blue-500 transition"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1">
            <label className="text-white text-sm font-medium">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#0f1117] border border-gray-700 text-white text-sm rounded-lg px-4 py-3 outline-none focus:border-blue-500 transition"
            />
          </div>

          {/* Agency Name */}
          <div className="flex flex-col gap-1">
            <label className="text-white text-sm font-medium">Agency Name</label>
            <input
              type="text"
              placeholder="My Agency"
              value={agencyName}
              onChange={(e) => setAgencyName(e.target.value)}
              className="w-full bg-[#0f1117] border border-gray-700 text-white text-sm rounded-lg px-4 py-3 outline-none focus:border-blue-500 transition"
            />
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm py-3 rounded-lg transition mt-2"
          >
            Create My Agency
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-2">
            <div className="flex-1 h-px bg-gray-800"></div>
            <span className="text-gray-500 text-xs">or</span>
            <div className="flex-1 h-px bg-gray-800"></div>
          </div>

          {/* GitHub Button */}
          <button className="w-full bg-transparent border border-gray-700 hover:border-gray-500 text-white font-semibold text-sm py-3 rounded-lg flex items-center justify-center gap-2 transition">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            Sign in with GitHub
          </button>

          {/* Sign in link */}
          <p className="text-center text-gray-500 text-sm mt-2">
            Already have an account?{' '}
            <button
              onClick={() => navigate('login')}
              className="text-blue-400 hover:text-blue-300 font-semibold"
            >
              Sign in
            </button>
          </p>

        </div>
      </div>
    </div>
  )
}