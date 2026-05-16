import React from 'react'

export default function AutomationPage() {
  return (
    <div className="h-full text-slate-300">
      <div className="flex min-h-screen">

        {/* BEGIN: LeftSidebar */}
        <aside className="w-64 flex-shrink-0 border-r border-white/10 flex flex-col bg-[#030712]" data-purpose="navigation-sidebar">

          {/* Logo Section */}
          <div className="p-8 flex flex-col items-center border-b border-white/5">
            <div className="w-20 h-20 mb-4 overflow-hidden rounded-xl">
              <img
                alt="SoloBot Agency Logo"
                className="object-cover w-full h-full p-2"
                src="https://lh3.googleusercontent.com/aida/ADBb0ugL9Ujs-uKiTX_FOOp3ie9uhjIBxABIU27l2AI5jekxqL9XhP27jgfd5UUBGOK7i1W4X94-z5G6nhjTlARn7lVZTAB4JTxuXHsshiKu8c3J3eNzTVN3siX5kYNxzOiY05-yLoDmIc_pUE1ekgRxA-hh441qGbsvWteV--yPmr4jlhFvXu1g4yJ0DIlGh4ZJx940jO0nlxISeYWzGsgNcPJLqw4RpLGnVXBKJbIDAK-Qjz0letYaBK5efTBzyZN89LKiZfUQFA9vHtA"
              />
            </div>
            <div className="text-center">
              <span className="text-white font-bold text-xl tracking-tight">
                SOLO<span className="text-emerald-400">BOT</span>
              </span>
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-semibold">Agency</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-4 py-6 space-y-8 overflow-y-auto" data-purpose="sidebar-nav">

            {/* Command Section */}
            <div>
              <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Command</p>
              <ul className="space-y-2">
                <li>
                  <a className="flex items-center px-4 py-2.5 text-sm font-medium rounded-lg hover:bg-white/5 transition-colors group" href="#">
                    <svg className="w-5 h-5 mr-3 text-slate-500 group-hover:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    Dashboard
                  </a>
                </li>
                <li>
                  <a className="flex items-center px-4 py-2.5 text-sm font-medium rounded-lg hover:bg-white/5 transition-colors group" href="#">
                    <svg className="w-5 h-5 mr-3 text-slate-500 group-hover:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    My Bots
                  </a>
                </li>
                <li>
                  <a className="flex items-center px-4 py-2.5 text-sm font-medium rounded-xl bg-white/10 text-white transition-colors" href="#">
                    <svg className="w-5 h-5 mr-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    Automation
                  </a>
                </li>
              </ul>
            </div>

            {/* Explore Section */}
            <div>
              <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Explore</p>
              <ul className="space-y-2">
                <li>
                  <a className="flex items-center px-4 py-2.5 text-sm font-medium rounded-lg hover:bg-white/5 transition-colors group" href="#">
                    <svg className="w-5 h-5 mr-3 text-slate-500 group-hover:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    Marketplace
                  </a>
                </li>
                <li>
                  <a className="flex items-center px-4 py-2.5 text-sm font-medium rounded-lg hover:bg-white/5 transition-colors group" href="#">
                    <svg className="w-5 h-5 mr-3 text-slate-500 group-hover:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    Analytics Hub
                  </a>
                </li>
              </ul>
            </div>

            {/* System Section */}
            <div className="pb-10">
              <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">System</p>
              <ul className="space-y-2">
                <li>
                  <a className="flex items-center px-4 py-2.5 text-sm font-medium rounded-lg hover:bg-white/5 transition-colors group" href="#">
                    <svg className="w-5 h-5 mr-3 text-slate-500 group-hover:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    Usage
                  </a>
                </li>
                <li>
                  <a className="flex items-center px-4 py-2.5 text-sm font-medium rounded-lg hover:bg-white/5 transition-colors group" href="#">
                    <svg className="w-5 h-5 mr-3 text-slate-500 group-hover:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    Billing
                  </a>
                </li>
                <li>
                  <a className="flex items-center px-4 py-2.5 text-sm font-medium rounded-lg hover:bg-white/5 transition-colors group" href="#">
                    <svg className="w-5 h-5 mr-3 text-slate-500 group-hover:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    Settings
                  </a>
                </li>
              </ul>
            </div>

          </nav>

          {/* Footer / User Profile */}
          <div className="p-4 border-t border-white/5">
            <button className="flex items-center w-full px-4 py-3 rounded-lg hover:bg-white/5 transition-colors group">
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300 mr-3">J</div>
              <span className="text-sm font-medium">Sign Out</span>
            </button>
          </div>

        </aside>
        {/* END: LeftSidebar */}

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-[#030712] relative">

          {/* BEGIN: ContentHeader */}
          <header className="sticky top-0 z-10 flex items-center justify-between px-10 py-10 bg-[#030712]/80 backdrop-blur-md">
            <div>
              <h1 className="text-4xl font-bold text-white tracking-tight">Automation Workflows</h1>
              <p className="mt-3 text-slate-400 text-lg">Chain bots together to create powerful automated workflows</p>
            </div>
            <button className="inline-flex items-center px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-semibold shadow-lg shadow-blue-900/20 transition-all active:scale-95">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
              </svg>
              Create Workflow
            </button>
          </header>
          {/* END: ContentHeader */}

          {/* BEGIN: WorkflowList */}
          <section className="px-10 space-y-6 pb-12" data-purpose="workflows-container">

            {/* Workflow Card 1 */}
            <article className="p-8 bg-[#0b1120] border border-white/5 rounded-[32px] flex items-center justify-between group hover:border-white/10 transition-all duration-300">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-4">
                  <h3 className="text-2xl font-bold text-white">Lead to CRM Pipeline</h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-emerald-400 bg-emerald-400/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5"></span>
                    Active
                  </span>
                </div>
                <div className="flex items-center space-x-6 text-sm text-slate-500">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    Trigger: New lead scraped
                  </div>
                  <span className="text-slate-700">→</span>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    Action: Add to Salesforce
                  </div>
                  <span className="text-slate-700">•</span>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    234 runs
                  </div>
                </div>
              </div>
              <button className="px-6 py-2.5 text-blue-400 font-semibold border border-blue-400/20 rounded-xl hover:bg-blue-400/10 transition-colors">
                Edit Workflow
              </button>
            </article>

            {/* Workflow Card 2 */}
            <article className="p-8 bg-[#0b1120] border border-white/5 rounded-[32px] flex items-center justify-between group hover:border-white/10 transition-all duration-300">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-4">
                  <h3 className="text-2xl font-bold text-white">Email Follow-up Sequence</h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-emerald-400 bg-emerald-400/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5"></span>
                    Active
                  </span>
                </div>
                <div className="flex items-center space-x-6 text-sm text-slate-500">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    Trigger: Contact imported
                  </div>
                  <span className="text-slate-700">→</span>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    Action: Send email series
                  </div>
                  <span className="text-slate-700">•</span>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    156 runs
                  </div>
                </div>
              </div>
              <button className="px-6 py-2.5 text-blue-400 font-semibold border border-blue-400/20 rounded-xl hover:bg-blue-400/10 transition-colors">
                Edit Workflow
              </button>
            </article>

            {/* Workflow Card 3 */}
            <article className="p-8 bg-[#0b1120] border border-white/5 rounded-[32px] flex items-center justify-between group hover:border-white/10 transition-all duration-300">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-4">
                  <h3 className="text-2xl font-bold text-white">Slack Notifications</h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-slate-500 bg-slate-500/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-500 mr-1.5"></span>
                    Paused
                  </span>
                </div>
                <div className="flex items-center space-x-6 text-sm text-slate-500">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    Trigger: Bot error detected
                  </div>
                  <span className="text-slate-700">→</span>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    Action: Send Slack message
                  </div>
                  <span className="text-slate-700">•</span>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    89 runs
                  </div>
                </div>
              </div>
              <button className="px-6 py-2.5 text-blue-400 font-semibold border border-blue-400/20 rounded-xl hover:bg-blue-400/10 transition-colors">
                Edit Workflow
              </button>
            </article>

          </section>
          {/* END: WorkflowList */}

          {/* BEGIN: CallToAction */}
          <section className="px-10 pb-20" data-purpose="cta-section">
            <div className="relative flex flex-col items-center justify-center p-20 bg-[#0b1120] border border-white/5 rounded-[40px] text-center">

              {/* Icon Overlay */}
              <div className="mb-10 w-24 h-24 flex items-center justify-center bg-[#030712] rounded-3xl border border-white/5">
                <svg className="w-12 h-12 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                </svg>
              </div>

              <h2 className="text-3xl font-bold text-white mb-4">Ready to automate more?</h2>
              <p className="text-slate-400 max-w-md mb-12">Connect your bots to external services and create powerful automation chains.</p>
              <button className="px-10 py-5 bg-[#1d4ed8] hover:bg-blue-700 text-white rounded-[24px] font-bold text-lg shadow-xl shadow-blue-600/10 transition-all hover:-translate-y-0.5 active:translate-y-0">
                Browse Integration Templates
              </button>

              {/* Subtle Background Decoration */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[40px]">
                <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-blue-600/5 blur-[100px]"></div>
                <div className="absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-emerald-600/5 blur-[100px]"></div>
              </div>

            </div>
          </section>
          {/* END: CallToAction */}

        </main>

      </div>
    </div>
  )
}
