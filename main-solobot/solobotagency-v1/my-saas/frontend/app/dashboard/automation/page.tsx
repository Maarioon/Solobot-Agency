export default function AutomationPage() {
  const automations = [
    { name: "Lead Follow-Up Sequence", status: "Active", runs: 142, lastRun: "2 mins ago" },
    { name: "Support Auto-Reply",      status: "Active", runs: 891, lastRun: "Just now" },
    { name: "Weekly Report Generator", status: "Paused", runs: 12,  lastRun: "3 days ago" },
    { name: "Onboarding Email Flow",   status: "Active", runs: 56,  lastRun: "1 hour ago" },
  ];

  const stats = [
    {
      label: "Active Automations",
      value: "3",
      icon: (
        <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </svg>
      ),
    },
    {
      label: "Total Runs Today",
      value: "1,089",
      icon: (
        <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </svg>
      ),
    },
    {
      label: "Success Rate",
      value: "98.7%",
      icon: (
        <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </svg>
      ),
    },
  ];

  return (
    <main className="space-y-8">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Automation</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your automated bot workflows</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition">
          + New Automation
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="mb-4">{stat.icon}</div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
            <div className="text-gray-500 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Automations Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Your Automations</h2>
        </div>
        <div className="divide-y divide-gray-100">
          {automations.map((a) => (
            <div key={a.name} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition">
              <div className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full ${a.status === "Active" ? "bg-emerald-500" : "bg-gray-300"}`} />
                <div>
                  <p className="text-sm font-semibold text-gray-800">{a.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Last run: {a.lastRun} · {a.runs} total runs
                  </p>
                </div>
              </div>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                a.status === "Active"
                  ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                  : "bg-gray-100 text-gray-500 border border-gray-200"
              }`}>
                {a.status}
              </span>
            </div>
          ))}
        </div>
      </div>

    </main>
  );
}
