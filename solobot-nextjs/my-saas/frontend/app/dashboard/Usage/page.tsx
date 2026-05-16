import React from 'react'

export default function UsagePage() {
  return (
    <div className="flex min-h-screen">

      {/* BEGIN: LeftSidebar */}
      <aside className="sidebar-bg w-64 flex-shrink-0 border-r border-gray-800 flex flex-col fixed h-full z-10" data-purpose="navigation-sidebar">

        {/* Brand/Logo Section */}
        <div className="p-8 flex flex-col items-center">
          <div className="w-40 h-auto mb-6">
            <img
              alt="SoloBot Agency Logo"
              className="w-full h-auto object-contain"
              src="https://lh3.googleusercontent.com/aida/ADBb0ugDh-10qG0ISzZo3ByWD36wCCo-MgpCP53ayB4s5DA_57Ert9tbfybM_LFK42KvJWKuLGHWgwvFQdObj5zm8gGDIhiNhoJmEm4JsFp-MI40aN_scVaGbE8m9vVMbDa00hURJ5UZG9bujJ1w6E39uf8NO0NQOsRQfAm3mHaB6SlMGJ2UwwCdzRmMzUC91N7dS7X00sga1wVO78ZGIiY0oCHIQGWUPwBzh60l_xurNz1omfTKXouwZJujexdBgzPgvYS2uCZCC5IiW04"
            />
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <a className="flex items-center px-4 py-3 text-gray-400 hover:text-white transition-colors" href="#">
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            Dashboard
          </a>
          <a className="flex items-center px-4 py-3 text-gray-400 hover:text-white transition-colors" href="#">
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            My Bots
          </a>
          <a className="flex items-center px-4 py-3 text-gray-400 hover:text-white transition-colors" href="#">
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            Automation
          </a>
          {/* Active Link: Usage */}
          <a className="flex items-center px-4 py-3 bg-gray-800 text-white rounded-lg transition-colors" href="#">
            <svg className="w-5 h-5 mr-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            Usage
          </a>
          <a className="flex items-center px-4 py-3 text-gray-400 hover:text-white transition-colors" href="#">
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            Billing
          </a>
          <a className="flex items-center px-4 py-3 text-gray-400 hover:text-white transition-colors" href="#">
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            Settings
          </a>
        </nav>

        {/* Sign Out Button */}
        <div className="p-4 border-t border-gray-800">
          <button className="flex items-center px-4 py-2 text-gray-400 hover:text-white transition-colors">
            <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center mr-3 text-xs font-bold text-white">J</div>
            Sign Out
          </button>
        </div>

      </aside>
      {/* END: LeftSidebar */}

      {/* BEGIN: MainContent */}
      <main className="flex-1 ml-64 p-8 main-bg overflow-y-auto" data-purpose="dashboard-main-area">

        {/* Section 1: Usage Analytics Header and Cards */}
        <section className="mb-12" id="usage-analytics">
          <h1 className="text-3xl font-bold mb-8">Usage Analytics</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Card: Total Runs */}
            <div className="card-bg p-6 rounded-xl border border-gray-800">
              <div className="flex justify-between items-start mb-4">
                <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
                <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <div className="text-3xl font-bold mb-1">8,500</div>
              <div className="text-gray-400 text-sm">Total Runs This Month</div>
            </div>

            {/* Card: Credits Used */}
            <div className="card-bg p-6 rounded-xl border border-gray-800">
              <div className="flex justify-between items-start mb-4">
                <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
                <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <div className="text-3xl font-bold mb-1">17,000</div>
              <div className="text-gray-400 text-sm">Credits Used</div>
            </div>

            {/* Card: Avg Daily Runs */}
            <div className="card-bg p-6 rounded-xl border border-gray-800">
              <div className="flex justify-between items-start mb-4">
                <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <div className="text-3xl font-bold mb-1">283</div>
              <div className="text-gray-400 text-sm">Avg Daily Runs</div>
            </div>

            {/* Card: Success Rate */}
            <div className="card-bg p-6 rounded-xl border border-gray-800">
              <div className="flex justify-between items-start mb-4">
                <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <div className="text-3xl font-bold mb-1">99.1%</div>
              <div className="text-gray-400 text-sm">Success Rate</div>
            </div>

          </div>
        </section>

        {/* Section 2: Top Bots by Usage (Progress Bars) */}
        <section className="mb-12" id="top-bots">
          <div className="card-bg p-8 rounded-xl border border-gray-800">
            <h2 className="text-2xl font-bold mb-8">Top Bots by Usage</h2>
            <div className="space-y-6">

              {/* Bot Row 1 */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-200">Support Response Bot</span>
                  <span className="text-gray-400">2,134 runs (25%)</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div className="progress-blue h-2 rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>

              {/* Bot Row 2 */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-200">Lead Scraper Bot</span>
                  <span className="text-gray-400">1,247 runs (15%)</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div className="progress-blue h-2 rounded-full" style={{ width: '65%' }}></div>
                </div>
              </div>

              {/* Bot Row 3 */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-200">Email Outreach Bot</span>
                  <span className="text-gray-400">892 runs (10%)</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div className="progress-blue h-2 rounded-full" style={{ width: '45%' }}></div>
                </div>
              </div>

              {/* Bot Row 4 */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-200">Content Generator Bot</span>
                  <span className="text-gray-400">634 runs (8%)</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div className="progress-blue h-2 rounded-full" style={{ width: '35%' }}></div>
                </div>
              </div>

              {/* Bot Row 5 */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-200">Analytics Reporter Bot</span>
                  <span className="text-gray-400">567 runs (7%)</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div className="progress-blue h-2 rounded-full" style={{ width: '30%' }}></div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Section 3: 6-Month Usage History */}
        <section className="mb-12" id="usage-history">
          <div className="card-bg p-8 rounded-xl border border-gray-800">
            <h2 className="text-2xl font-bold mb-8">6-Month Usage History</h2>
            <div className="space-y-6">
              {/* Table-like layout for comparisons */}
              <div className="grid grid-cols-12 gap-4">

                {/* Header */}
                <div className="col-span-1"></div>
                <div className="col-span-5 text-xs text-gray-500 uppercase tracking-wider">Bot Runs</div>
                <div className="col-span-1"></div>
                <div className="col-span-5 text-xs text-gray-500 uppercase tracking-wider">Credits Used</div>

                {/* Jan */}
                <div className="col-span-1 py-1 text-sm text-gray-400">Jan</div>
                <div className="col-span-5 flex items-center gap-4">
                  <div className="flex-1 bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="progress-blue h-full" style={{ width: '35%' }}></div>
                  </div>
                  <span className="text-sm font-semibold w-12 text-right">4,200</span>
                </div>
                <div className="col-span-1"></div>
                <div className="col-span-5 flex items-center gap-4">
                  <div className="flex-1 bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="progress-green h-full" style={{ width: '35%' }}></div>
                  </div>
                  <span className="text-sm font-semibold w-12 text-right">8,400</span>
                </div>

                {/* Feb */}
                <div className="col-span-1 py-1 text-sm text-gray-400">Feb</div>
                <div className="col-span-5 flex items-center gap-4">
                  <div className="flex-1 bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="progress-blue h-full" style={{ width: '45%' }}></div>
                  </div>
                  <span className="text-sm font-semibold w-12 text-right">5,100</span>
                </div>
                <div className="col-span-1"></div>
                <div className="col-span-5 flex items-center gap-4">
                  <div className="flex-1 bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="progress-green h-full" style={{ width: '45%' }}></div>
                  </div>
                  <span className="text-sm font-semibold w-12 text-right">10,200</span>
                </div>

                {/* Mar */}
                <div className="col-span-1 py-1 text-sm text-gray-400">Mar</div>
                <div className="col-span-5 flex items-center gap-4">
                  <div className="flex-1 bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="progress-blue h-full" style={{ width: '42%' }}></div>
                  </div>
                  <span className="text-sm font-semibold w-12 text-right">4,800</span>
                </div>
                <div className="col-span-1"></div>
                <div className="col-span-5 flex items-center gap-4">
                  <div className="flex-1 bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="progress-green h-full" style={{ width: '42%' }}></div>
                  </div>
                  <span className="text-sm font-semibold w-12 text-right">9,600</span>
                </div>

                {/* Apr */}
                <div className="col-span-1 py-1 text-sm text-gray-400">Apr</div>
                <div className="col-span-5 flex items-center gap-4">
                  <div className="flex-1 bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="progress-blue h-full" style={{ width: '55%' }}></div>
                  </div>
                  <span className="text-sm font-semibold w-12 text-right">6,200</span>
                </div>
                <div className="col-span-1"></div>
                <div className="col-span-5 flex items-center gap-4">
                  <div className="flex-1 bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="progress-green h-full" style={{ width: '55%' }}></div>
                  </div>
                  <span className="text-sm font-semibold w-12 text-right">12,400</span>
                </div>

                {/* May */}
                <div className="col-span-1 py-1 text-sm text-gray-400">May</div>
                <div className="col-span-5 flex items-center gap-4">
                  <div className="flex-1 bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="progress-blue h-full" style={{ width: '65%' }}></div>
                  </div>
                  <span className="text-sm font-semibold w-12 text-right">7,100</span>
                </div>
                <div className="col-span-1"></div>
                <div className="col-span-5 flex items-center gap-4">
                  <div className="flex-1 bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="progress-green h-full" style={{ width: '65%' }}></div>
                  </div>
                  <span className="text-sm font-semibold w-12 text-right">14,200</span>
                </div>

                {/* Jun */}
                <div className="col-span-1 py-1 text-sm text-gray-400">Jun</div>
                <div className="col-span-5 flex items-center gap-4">
                  <div className="flex-1 bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="progress-blue h-full" style={{ width: '80%' }}></div>
                  </div>
                  <span className="text-sm font-semibold w-12 text-right">8,500</span>
                </div>
                <div className="col-span-1"></div>
                <div className="col-span-5 flex items-center gap-4">
                  <div className="flex-1 bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="progress-green h-full" style={{ width: '80%' }}></div>
                  </div>
                  <span className="text-sm font-semibold w-12 text-right">17,000</span>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Section 4: 12-Month ROI Projection */}
        <section className="mb-12" id="roi-projection">
          <div className="card-bg p-8 rounded-xl border border-gray-800">
            <h2 className="text-2xl font-bold mb-10">12-Month ROI Projection</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

              {/* ROI Card: Current */}
              <div className="border border-green-500 rounded-2xl p-8 flex flex-col items-center text-center">
                <span className="text-gray-400 text-sm mb-4">Current Month</span>
                <div className="text-4xl font-bold mb-4">£12,890</div>
                <span className="text-green-500 text-xs font-bold tracking-widest">PROJECTED SAVINGS</span>
              </div>

              {/* ROI Card: 3 Months */}
              <div className="border border-purple-600 rounded-2xl p-8 flex flex-col items-center text-center">
                <span className="text-gray-400 text-sm mb-4">3 Months</span>
                <div className="text-4xl font-bold mb-4">£38,670</div>
                <span className="text-purple-600 text-xs font-bold tracking-widest">PROJECTED SAVINGS</span>
              </div>

              {/* ROI Card: 6 Months */}
              <div className="border border-blue-600 rounded-2xl p-8 flex flex-col items-center text-center">
                <span className="text-gray-400 text-sm mb-4">6 Months</span>
                <div className="text-4xl font-bold mb-4">£77,340</div>
                <span className="text-blue-600 text-xs font-bold tracking-widest">PROJECTED SAVINGS</span>
              </div>

              {/* ROI Card: 12 Months */}
              <div className="border border-orange-500 rounded-2xl p-8 flex flex-col items-center text-center">
                <span className="text-gray-400 text-sm mb-4">12 Months</span>
                <div className="text-4xl font-bold mb-4">£154,680</div>
                <span className="text-orange-500 text-xs font-bold tracking-widest">PROJECTED SAVINGS</span>
              </div>

            </div>
          </div>
        </section>

      </main>
      {/* END: MainContent */}

    </div>
  )
}
