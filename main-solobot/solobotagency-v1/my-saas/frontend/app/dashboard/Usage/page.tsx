export default function UsagePage() {
  return (
    <main className="space-y-8">

      {/* ── Stat Cards ── */}
      <section>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Usage Analytics</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Total Runs */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <svg className="w-6 h-6 text-indigo-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <div className="text-3xl font-bold text-gray-900 mb-1">8,500</div>
            <div className="text-gray-500 text-sm">Total Runs This Month</div>
          </div>

          {/* Credits Used */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <svg className="w-6 h-6 text-indigo-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <div className="text-3xl font-bold text-gray-900 mb-1">17,000</div>
            <div className="text-gray-500 text-sm">Credits Used</div>
          </div>

          {/* Avg Daily Runs */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <svg className="w-6 h-6 text-emerald-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <div className="text-3xl font-bold text-gray-900 mb-1">283</div>
            <div className="text-gray-500 text-sm">Avg Daily Runs</div>
          </div>

          {/* Success Rate */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <svg className="w-6 h-6 text-emerald-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <div className="text-3xl font-bold text-gray-900 mb-1">99.1%</div>
            <div className="text-gray-500 text-sm">Success Rate</div>
          </div>

        </div>
      </section>

      {/* ── Top Bots ── */}
      <section>
        <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Top Bots by Usage</h2>
          <div className="space-y-6">
            {[
              { name: "Support Response Bot", runs: "2,134 runs (25%)", width: "100%" },
              { name: "Lead Scraper Bot",      runs: "1,247 runs (15%)", width: "65%" },
              { name: "Email Outreach Bot",    runs: "892 runs (10%)",   width: "45%" },
            ].map((bot) => (
              <div key={bot.name}>
                <div className="flex justify-between text-sm text-gray-700 mb-2">
                  <span className="font-medium">{bot.name}</span>
                  <span className="text-gray-500">{bot.runs}</span>
                </div>
                <div className="w-full bg-gray-100 h-2.5 rounded-full">
                  <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: bot.width }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6-Month History ── */}
      <section>
        <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">6-Month Usage History</h2>
          <div className="divide-y divide-gray-100">
            {[
              { month: "Jan", runs: "4,200", credits: "8,400" },
              { month: "Feb", runs: "5,100", credits: "10,200" },
              { month: "Mar", runs: "4,800", credits: "9,600" },
              { month: "Apr", runs: "6,200", credits: "12,400" },
              { month: "May", runs: "7,100", credits: "14,200" },
              { month: "Jun", runs: "8,500", credits: "17,000" },
            ].map((row) => (
              <div key={row.month} className="flex justify-between py-3 text-sm">
                <span className="font-semibold text-gray-800 w-12">{row.month}</span>
                <span className="text-gray-600">{row.runs} runs</span>
                <span className="text-gray-400">{row.credits} credits</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROI Projection ── */}
      <section>
        <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-10">12-Month ROI Projection</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { amount: "£12,890",  label: "Current Month", border: "border-emerald-500",  text: "text-emerald-600" },
              { amount: "£38,670",  label: "3 Months",      border: "border-purple-500",   text: "text-purple-600" },
              { amount: "£77,340",  label: "6 Months",      border: "border-indigo-600",   text: "text-indigo-600" },
              { amount: "£154,680", label: "12 Months",     border: "border-orange-500",   text: "text-orange-600" },
            ].map((item) => (
              <div key={item.label} className={`border-2 ${item.border} rounded-2xl p-6 text-center bg-gray-50`}>
                <div className={`text-3xl font-bold ${item.text}`}>{item.amount}</div>
                <div className="text-sm text-gray-500 mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
