import React from 'react'

export default function BillingPage() {
  return (
    <div className="flex min-h-screen">

      {/* BEGIN: LeftSidebar */}
      <aside className="sidebar-width bg-solobot-sidebar border-r border-gray-800 flex flex-col sticky top-0 h-screen" data-purpose="navigation-sidebar">

        {/* Logo Section */}
        <div className="p-8 flex flex-col items-center">
          <div className="w-24 h-24 bg-[#3b6d7c] rounded-2xl flex items-center justify-center mb-4 overflow-hidden shadow-lg">
            <img
              alt="Solobot Agency Logo"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida/ADBb0ujRwWVE0tilE3zYJsqDhBP1GmiW70Fuwh4N1PjMzDm6UeZTlF8gepVPeqVt3nijmhCaBm92amU6-TPozE5qSxeF_wSE77hAFT4ubdWuNAm14YNKPnJox0YfqaAyoJSviRa-aHyXXaqZ74JiInyIeYsE0eAGnfUfInejfVjda4tSBgzt2G-Ui6u1P03zz4coQ17B8HfiQ8oCZVZYbfI6De3g2qMwqVzK_4AgS_xY1SRpPY0SIt8CUbpVA0XVqCaqpCEOUkOeiYD4LPU"
            />
          </div>
          <div className="text-center">
            <h1 className="text-xl font-bold tracking-tight">SOLO<span className="text-solobot-accent">BOT</span></h1>
            <p className="text-xs text-gray-400 uppercase tracking-widest">Agency</p>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <a className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white transition-colors" href="#">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <span>Dashboard</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white transition-colors" href="#">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <span>My Bots</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white transition-colors" href="#">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <span>Automation</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white transition-colors" href="#">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 01-2 2h22a2 2 0 01-2-2v-6a2 2 0 00-2-2h-2a2 2 0 00-2 2v6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <span>Usage</span>
          </a>
          {/* Active Link: Billing */}
          <a className="flex items-center gap-3 px-4 py-3 bg-[#1a1c1e] text-white rounded-lg" href="#">
            <svg className="w-5 h-5 text-solobot-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <span>Billing</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white transition-colors" href="#">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <span>Settings</span>
          </a>
        </nav>

        {/* User Section */}
        <div className="mt-auto p-4 border-t border-gray-800">
          <button className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white transition-colors w-full">
            <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs">N</div>
            <span>Sign Out</span>
          </button>
        </div>

      </aside>
      {/* END: LeftSidebar */}

      {/* BEGIN: MainContent */}
      <main className="main-content flex flex-col p-8 overflow-y-auto" data-purpose="billing-dashboard-content">

        <header className="mb-8">
          <h1 className="text-3xl font-bold">Billing &amp; Subscription</h1>
        </header>

        {/* BEGIN: SubscriptionPlanSection */}
        <section className="mb-8" data-purpose="subscription-card-container">
          <div className="bg-solobot-card rounded-2xl p-8 border border-gray-800 shadow-xl">
            <div className="flex justify-between items-start mb-6">
              <div data-purpose="plan-info">
                <h2 className="text-2xl font-bold mb-2">PRO Plan</h2>
                <p className="text-gray-400 text-sm">3 concurrent threads, semi-autonomous operation</p>
              </div>
              <div className="text-right" data-purpose="billing-date">
                <p className="text-gray-500 text-xs mb-1">Next billing date</p>
                <p className="font-semibold">July 1, 2024</p>
              </div>
            </div>
            <div className="flex justify-between items-end">
              <div>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-4xl font-bold">£99</span>
                  <span className="text-gray-500 text-sm">/month</span>
                </div>
                <ul className="space-y-3" data-purpose="features-list">
                  <li className="flex items-center gap-3 text-sm">
                    <svg className="w-5 h-5 text-solobot-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                    </svg>
                    <span>150 daily runs</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <svg className="w-5 h-5 text-solobot-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                    </svg>
                    <span>3 concurrent threads</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <svg className="w-5 h-5 text-solobot-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                    </svg>
                    <span>Semi-autonomous operation</span>
                  </li>
                </ul>
              </div>
              <button className="px-6 py-2.5 border border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors" data-purpose="action-button">
                Manage Subscription
              </button>
            </div>
          </div>
        </section>
        {/* END: SubscriptionPlanSection */}

        {/* BEGIN: PaymentMethodSection */}
        <section className="mb-8" data-purpose="payment-method-container">
          <div className="bg-solobot-card rounded-2xl p-8 border border-gray-800 shadow-xl">
            <h2 className="text-xl font-bold mb-6">Payment Method</h2>
            <div className="bg-[#0d1117] border border-gray-800 rounded-xl p-4 flex items-center justify-between" data-purpose="payment-details-row">
              <div className="flex items-center gap-4">
                <div className="w-12 h-8 bg-solobot-blue rounded-md flex items-center justify-center text-white" data-purpose="card-icon">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v4z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium tracking-widest text-sm">•••• •••• •••• 4242</p>
                  <p className="text-xs text-gray-500">Expires 12/25</p>
                </div>
              </div>
              <button className="px-4 py-2 text-solobot-blue text-sm font-medium border border-gray-800 rounded-lg hover:bg-gray-800 transition-colors">
                Update
              </button>
            </div>
          </div>
        </section>
        {/* END: PaymentMethodSection */}

        {/* BEGIN: InvoiceHistorySection */}
        <section className="mb-8" data-purpose="invoice-history-container">
          <div className="bg-solobot-card rounded-2xl p-8 border border-gray-800 shadow-xl">
            <h2 className="text-xl font-bold mb-6">Invoice History</h2>
            <div className="space-y-3" data-purpose="invoices-list">

              {/* Invoice Row 1 */}
              <div className="bg-[#0d1117] border border-gray-800 rounded-xl p-4 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-medium">INV-2024-06</span>
                  <span className="text-xs text-gray-500">Jun 1, 2024</span>
                </div>
                <div className="flex items-center gap-2 text-solobot-accent text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                  <span>Paid</span>
                </div>
                <div className="flex items-center gap-6">
                  <span className="font-bold">£99</span>
                  <button className="text-gray-500 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Invoice Row 2 */}
              <div className="bg-[#0d1117] border border-gray-800 rounded-xl p-4 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-medium">INV-2024-05</span>
                  <span className="text-xs text-gray-500">May 1, 2024</span>
                </div>
                <div className="flex items-center gap-2 text-solobot-accent text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                  <span>Paid</span>
                </div>
                <div className="flex items-center gap-6">
                  <span className="font-bold">£99</span>
                  <button className="text-gray-500 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Invoice Row 3 */}
              <div className="bg-[#0d1117] border border-gray-800 rounded-xl p-4 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-medium">INV-2024-04</span>
                  <span className="text-xs text-gray-500">Apr 1, 2024</span>
                </div>
                <div className="flex items-center gap-2 text-solobot-accent text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                  <span>Paid</span>
                </div>
                <div className="flex items-center gap-6">
                  <span className="font-bold">£99</span>
                  <button className="text-gray-500 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Invoice Row 4 */}
              <div className="bg-[#0d1117] border border-gray-800 rounded-xl p-4 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-medium">INV-2024-03</span>
                  <span className="text-xs text-gray-500">Mar 1, 2024</span>
                </div>
                <div className="flex items-center gap-2 text-solobot-accent text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                  <span>Paid</span>
                </div>
                <div className="flex items-center gap-6">
                  <span className="font-bold">£99</span>
                  <button className="text-gray-500 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </button>
                </div>
              </div>

            </div>
          </div>
        </section>
        {/* END: InvoiceHistorySection */}

      </main>
      {/* END: MainContent */}

    </div>
  )
}
