import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import logo from '../../assets/3414f02e-7cd0-4f26-8bfc-8ba90db0a606.png'
import { LogoutModal } from './LogoutModal'

const navGroups = [
  {
    label: 'COMMAND',
    items: [
      { label: 'Dashboard', path: '/dashboard' },
      { label: 'My Bots', path: '/dashboard/bots' },
      { label: 'Automation', path: '/dashboard/automation' },
    ]
  },
  {
    label: 'EXPLORE',
    items: [
      { label: 'Marketplace', path: '/dashboard/marketplace' },
      { label: 'Analytics Hub', path: '/dashboard/analytics' },
    ]
  },
  {
    label: 'SYSTEM',
    items: [
      { label: 'Usage', path: '/dashboard/usage' },
      { label: 'Billing', path: '/dashboard/billing' },
      { label: 'Settings', path: '/dashboard/settings' },
    ]
  },
]

export default function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()
  const [showLogout, setShowLogout] = useState(false)

  return (
    <>
      <aside className="w-52 bg-[#0b1018] border-r border-gray-800 fixed h-screen flex flex-col z-40">

        {/* LOGO */}
        <div
          className="flex flex-col items-center pt-5 pb-4 border-b border-gray-800 cursor-pointer"
          onClick={() => navigate('/dashboard')}
        >
          <img src={logo} className="w-10 h-10 rounded-lg mb-2" alt="Logo" />
          <span className="text-sm font-black">
            SOLO<span className="text-emerald-400">BOT</span>
          </span>
          <span className="text-[9px] text-gray-600 uppercase tracking-widest">AGENCY</span>
        </div>

        {/* NAV */}
        <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
          {navGroups.map(group => (
            <div key={group.label}>
              <p className="text-[9px] text-gray-600 uppercase mb-2 px-1">{group.label}</p>
              {group.items.map(item => (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs transition mb-0.5
                    ${location.pathname === item.path
                      ? 'bg-gray-800 text-white'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          ))}
        </nav>

        {/* SIGN OUT */}
        <div className="border-t border-gray-800 p-3">
          <button
            onClick={() => setShowLogout(true)}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs text-gray-400 hover:text-red-400 hover:bg-red-900/10 rounded-lg transition"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            Sign Out
          </button>
        </div>

      </aside>

      {/* Logout Modal */}
      {showLogout && <LogoutModal onCancel={() => setShowLogout(false)} />}
    </>
  )
}