import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { useAuth } from '@/lib/auth'

export default function SettingsPage() {
  const navigate = useNavigate()
  const { logout, user } = useAuth()
  const [fullName, setFullName] = useState(user?.name ?? 'Joe Black')
  const [email, setEmail] = useState(user?.email ?? 'joe@un.com')
  const [notifications, setNotifications] = useState({
    botFailure: true,
    usageWarnings: true,
    weeklyReports: false,
  })
  const [showLogoutModal, setShowLogoutModal] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <DashboardLayout>

      <h1 className="text-2xl font-bold mb-8">Settings</h1>

      <div className="max-w-2xl space-y-6">

        {/* Profile Settings */}
        <section className="bg-[#0b1018] border border-gray-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <h2 className="text-sm font-bold uppercase tracking-widest">Profile Settings</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs text-gray-400 mb-1.5 block">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                className="w-full bg-[#05070a] border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500 transition"
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1.5 block">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-[#05070a] border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500 transition"
              />
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-5 py-2.5 rounded-lg transition">
              Save Changes
            </button>
          </div>
        </section>

        {/* Notifications */}
        <section className="bg-[#0b1018] border border-gray-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <h2 className="text-sm font-bold uppercase tracking-widest">Notifications</h2>
          </div>

          <div className="space-y-4">
            {[
              { key: 'botFailure', label: 'Bot Failure Alerts', desc: 'Get notified when a bot encounters an error' },
              { key: 'usageWarnings', label: 'Usage Warnings', desc: 'Alert when approaching credit limit' },
              { key: 'weeklyReports', label: 'Weekly Reports', desc: 'Receive weekly performance summaries' },
            ].map(item => (
              <div key={item.key} className="flex items-center justify-between py-2 border-b border-gray-800 last:border-0">
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                </div>
                <button
                  onClick={() => setNotifications(prev => ({ ...prev, [item.key]: !prev[item.key as keyof typeof prev] }))}
                  className={`w-10 h-6 rounded-full transition-colors relative ${
                    notifications[item.key as keyof typeof notifications] ? 'bg-blue-600' : 'bg-gray-700'
                  }`}
                >
                  <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    notifications[item.key as keyof typeof notifications] ? 'left-5' : 'left-1'
                  }`} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Security */}
        <section className="bg-[#0b1018] border border-gray-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <h2 className="text-sm font-bold uppercase tracking-widest">Security</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-gray-800">
              <div>
                <p className="text-sm font-medium">Change Password</p>
                <p className="text-xs text-gray-500 mt-0.5">Last changed 3 months ago</p>
              </div>
              <button className="text-xs text-blue-400 hover:text-blue-300 border border-blue-900 hover:border-blue-600 px-4 py-1.5 rounded-lg transition">
                Update →
              </button>
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium">Two-Factor Authentication</p>
                <p className="text-xs text-emerald-400 mt-0.5">Enabled</p>
              </div>
              <button className="text-xs text-blue-400 hover:text-blue-300 border border-blue-900 hover:border-blue-600 px-4 py-1.5 rounded-lg transition">
                Configure →
              </button>
            </div>
          </div>
        </section>

        {/* API Keys */}
        <section className="bg-[#0b1018] border border-gray-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <h2 className="text-sm font-bold uppercase tracking-widest">API Keys</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-gray-800">
              <div>
                <p className="text-xs text-gray-500 mb-1">Production API Key</p>
                <p className="text-sm font-mono text-gray-300">sk_live_••••••••••••••••4a2b</p>
              </div>
              <button className="text-xs text-gray-300 hover:text-white border border-gray-700 hover:border-gray-500 px-4 py-1.5 rounded-lg transition">
                Regenerate
              </button>
            </div>
            <button className="w-full border border-dashed border-gray-700 hover:border-gray-500 text-gray-400 hover:text-white text-xs py-3 rounded-xl transition">
              + Create New API Key
            </button>
          </div>
        </section>

        {/* Danger Zone */}
        <section className="bg-[#0b1018] border border-red-900/40 rounded-2xl p-6">
          <h2 className="text-sm font-bold uppercase tracking-widest text-red-400 mb-4">Sign Out</h2>
          <p className="text-xs text-gray-500 mb-4">Active bots will continue running in the background after you sign out.</p>
          <button
            onClick={() => setShowLogoutModal(true)}
            className="text-xs font-bold text-red-400 hover:text-white border border-red-900 hover:bg-red-600 hover:border-red-600 px-5 py-2.5 rounded-lg transition"
          >
            Sign Out
          </button>
        </section>

      </div>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[#0f1521] border border-gray-800 rounded-2xl p-8 w-full max-w-sm text-center">

            <div className="w-14 h-14 bg-red-900/40 rounded-full flex items-center justify-center mx-auto mb-5">
              <svg className="w-7 h-7 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>

            <h3 className="text-lg font-bold mb-2">Pause your workforce?</h3>
            <p className="text-sm text-gray-400 mb-8">Active bots will continue running in the background.</p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 border border-gray-700 hover:border-gray-500 text-white text-sm font-semibold py-3 rounded-xl transition"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm font-bold py-3 rounded-xl transition"
              >
                Confirm Logout
              </button>
            </div>

          </div>
        </div>
      )}

    </DashboardLayout>
  )
}