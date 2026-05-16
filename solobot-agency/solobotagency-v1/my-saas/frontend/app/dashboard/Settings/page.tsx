import React from 'react'

export default function SettingPage() {
  return (
    <div className="flex min-h-screen font-sans">

      {/* BEGIN: Left Sidebar */}
      <aside className="w-64 bg-black flex flex-col border-r border-gray-800 shrink-0" data-purpose="sidebar-navigation">

        {/* Logo Section */}
        <div className="p-8 flex flex-col items-center">
          <img
            alt="Solobot Agency"
            className="h-24 w-auto mb-4 object-contain"
            src="https://lh3.googleusercontent.com/aida/ADBb0uhfrwW_bLvVP0JZOGNv2439LOkVv3Oz4T2qqlbF4MDf6tpwmO9pbksnU_2SeWFsg_KH2HmHhYdGFWnt7Dt0t0kpU2VtwQ9-nz5J7ZVsgdKsfpVySFZrNiI7qL73ONV7DSWgw-OIOmLLFlatPH0iP3M6vHGFMIAc3kj0LrUVb136UL37XeplOpX2qWeSZIJGNd3qZ8Dn3AIy2XZ7yZj0aKE3umssntOzEFpw56cFqX9QFNNOAY6GtO7ToTj9OLjqQuU75euogkh6kvA"
          />
          <div className="text-center">
            <h1 className="text-white font-bold tracking-widest text-lg">SOLO<span className="text-green-500">BOT</span></h1>
            <p className="text-gray-400 text-xs tracking-[0.2em] uppercase">Agency</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 mt-4 space-y-2">
          <a className="flex items-center px-4 py-3 text-gray-400 hover:bg-gray-900 rounded-lg transition-colors" href="#">
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            Dashboard
          </a>
          <a className="flex items-center px-4 py-3 text-gray-400 hover:bg-gray-900 rounded-lg transition-colors" href="#">
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            My Bots
          </a>
          <a className="flex items-center px-4 py-3 text-gray-400 hover:bg-gray-900 rounded-lg transition-colors" href="#">
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            Automation
          </a>
          <a className="flex items-center px-4 py-3 text-gray-400 hover:bg-gray-900 rounded-lg transition-colors" href="#">
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            Usage
          </a>
          <a className="flex items-center px-4 py-3 text-gray-400 hover:bg-gray-900 rounded-lg transition-colors" href="#">
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            Billing
          </a>
          {/* Active Link: Settings */}
          <a className="flex items-center px-4 py-3 bg-[#111827] text-green-500 rounded-lg border border-gray-800" href="#">
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            Settings
          </a>
        </nav>

        {/* Sign Out Section */}
        <div className="mt-auto border-t border-gray-800 p-4">
          <button className="flex items-center w-full px-4 py-3 text-gray-400 hover:text-white transition-colors">
            <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center mr-3 text-xs">N</div>
            Sign Out
          </button>
        </div>

      </aside>
      {/* END: Left Sidebar */}

      {/* BEGIN: Main Content Section */}
      <main className="flex-1 overflow-y-auto p-12" data-purpose="settings-view">

        <header className="mb-10">
          <h2 className="text-3xl font-bold text-white">Settings</h2>
        </header>

        <div className="max-w-4xl space-y-8">

          {/* BEGIN: Profile Settings Block */}
          <section className="bg-[#0f172a] rounded-xl p-8 border border-gray-800" data-purpose="profile-settings-card">
            <div className="flex items-center mb-8">
              <svg className="w-6 h-6 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
              <h3 className="text-xl font-semibold">Profile Settings</h3>
            </div>
            <form className="space-y-6">
              <div data-purpose="input-group">
                <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                <input
                  className="w-full bg-[#0b1120] border border-gray-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  defaultValue="Joe Black"
                  type="text"
                />
              </div>
              <div data-purpose="input-group">
                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                <input
                  className="w-full bg-[#0b1120] border border-gray-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  defaultValue="joe@un.com"
                  type="email"
                />
              </div>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors" type="button">
                Save Changes
              </button>
            </form>
          </section>
          {/* END: Profile Settings Block */}

          {/* BEGIN: Security Block */}
          <section className="bg-[#0f172a] rounded-xl p-8 border border-gray-800" data-purpose="security-settings-card">
            <div className="flex items-center mb-8">
              <svg className="w-6 h-6 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
              <h3 className="text-xl font-semibold">Security</h3>
            </div>
            <div className="space-y-4">

              {/* Change Password Row */}
              <div className="flex items-center justify-between p-6 bg-[#0b1120] border border-gray-800 rounded-xl" data-purpose="security-option">
                <div>
                  <p className="font-medium">Change Password</p>
                  <p className="text-sm text-gray-500">Last changed 3 months ago</p>
                </div>
                <a className="text-blue-500 hover:text-blue-400 text-sm font-medium flex items-center" href="#">
                  Update <span className="ml-1">→</span>
                </a>
              </div>

              {/* 2FA Row */}
              <div className="flex items-center justify-between p-6 bg-[#0b1120] border border-gray-800 rounded-xl" data-purpose="security-option">
                <div>
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className="text-sm text-green-500">Enabled</p>
                </div>
                <a className="text-blue-500 hover:text-blue-400 text-sm font-medium flex items-center" href="#">
                  Configure <span className="ml-1">→</span>
                </a>
              </div>

            </div>
          </section>
          {/* END: Security Block */}

          {/* BEGIN: API Keys Block */}
          {/* END: API Keys Block */}

          {/* BEGIN: Notifications Block */}
          <section className="bg-[#0f172a] rounded-xl p-8 border border-gray-800" data-purpose="notifications-card">
            <div className="flex items-center mb-8">
              <svg className="w-6 h-6 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
              <h3 className="text-xl font-semibold">Notifications</h3>
            </div>
            <div className="space-y-4">

              {/* Notification Option 1 */}
              <div className="flex items-center justify-between p-6 bg-[#0b1120] border border-gray-800 rounded-xl" data-purpose="notification-toggle">
                <div>
                  <p className="font-medium">Bot Failure Alerts</p>
                  <p className="text-sm text-gray-500">Get notified when a bot encounters an error</p>
                </div>
                <input
                  className="w-6 h-6 rounded bg-[#1e293b] border-transparent text-blue-600 focus:ring-offset-[#0b1120] focus:ring-blue-600"
                  defaultChecked
                  type="checkbox"
                />
              </div>

              {/* Notification Option 2 */}
              <div className="flex items-center justify-between p-6 bg-[#0b1120] border border-gray-800 rounded-xl" data-purpose="notification-toggle">
                <div>
                  <p className="font-medium">Usage Warnings</p>
                  <p className="text-sm text-gray-500">Alert when approaching credit limit</p>
                </div>
                <input
                  className="w-6 h-6 rounded bg-[#1e293b] border-transparent text-blue-600 focus:ring-offset-[#0b1120] focus:ring-blue-600"
                  defaultChecked
                  type="checkbox"
                />
              </div>

              {/* Notification Option 3 */}
              <div className="flex items-center justify-between p-6 bg-[#0b1120] border border-gray-800 rounded-xl" data-purpose="notification-toggle">
                <div>
                  <p className="font-medium">Weekly Reports</p>
                  <p className="text-sm text-gray-500">Receive weekly performance summaries</p>
                </div>
                <input
                  className="w-6 h-6 rounded bg-[#1e293b] border-transparent text-blue-600 focus:ring-offset-[#0b1120] focus:ring-blue-600"
                  type="checkbox"
                />
              </div>

            </div>
          </section>
          {/* END: Notifications Block */}

          {/* API Keys Card */}
          <section className="bg-[#0f172a] rounded-xl p-8 border border-gray-800" data-purpose="api-keys-card">
            <div className="flex items-center mb-8">
              <svg className="w-6 h-6 text-blue-500 mr-3" fill="none" stroke="currentColor" style={{ transform: 'rotate(-45deg)' }} viewBox="0 0 24 24">
                <path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
              <h3 className="text-xl font-semibold">API Keys</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-6 bg-[#0b1120] border border-gray-800 rounded-xl" data-purpose="api-key-item">
                <div>
                  <p className="font-medium">Production API Key</p>
                  <p className="text-sm font-mono text-gray-500 mt-1">sk_live_••••••••••••••••4a2b</p>
                </div>
                <button className="px-4 py-2 border border-gray-700 rounded-lg text-sm text-blue-500 hover:bg-gray-800 transition-colors">
                  Regenerate
                </button>
              </div>
              <button className="w-full flex items-center justify-center p-4 border border-dashed border-gray-700 rounded-xl text-gray-400 hover:text-white hover:border-gray-500 transition-all">
                <span className="mr-2 text-xl font-light">+</span> Create New API Key
              </button>
            </div>
          </section>

        </div>
      </main>
      {/* END: Main Content Section */}

    </div>
  )
}
