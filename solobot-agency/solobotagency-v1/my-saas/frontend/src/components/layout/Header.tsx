import React from 'react'
import { useNavigate } from 'react-router-dom'
import logo from '../../assets/3414f02e-7cd0-4f26-8bfc-8ba90db0a606.png'

export default function Header() {
  const navigate = useNavigate()

  return (
    <header className="w-full px-10 py-5 flex items-center justify-between bg-[#050d18] border-b border-[#0f1720]">
      <div className="flex items-center gap-4 cursor-pointer" onClick={() => navigate('/')}>
        <div className="bg-black p-3 rounded-lg flex items-center justify-center">
          <img
            src={logo}
            alt="Solobotagency Logo"
            className="h-12 w-12 object-contain"
          />
        </div>
        <span className="text-white text-lg font-semibold tracking-wide">
          SOLOBOTAGENCY
        </span>
      </div>

      <nav className="flex items-center gap-10">
        <a
          onClick={() => navigate('/auth/login')}
          className="text-sm text-gray-300 hover:text-white transition cursor-pointer"
        >
          Dashboard
        </a>

        <button
          onClick={() => navigate('/auth/signup')}
          className="px-6 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-purple-500 to-indigo-500 hover:opacity-90 transition"
        >
          GET STARTED
        </button>
      </nav>
    </header>
  )
}