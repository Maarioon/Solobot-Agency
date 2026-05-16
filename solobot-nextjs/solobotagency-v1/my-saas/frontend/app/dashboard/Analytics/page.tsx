export default function AnalyticsPage() {
  const topBots = [
    { name: "Support Response Bot", pct: 100, runs: "2,134" },
    { name: "Lead Scraper Bot",     pct: 72,  runs: "1,538" },
    { name: "Email Outreach Bot",   pct: 55,  runs: "1,172" },
    { name: "Onboarding Flow Bot",  pct: 38,  runs: "810" },
  ];

  const heatmap = [
    { day: "Mon", slots: [3, 5, 8, 6, 9, 7, 2] },
    { day: "Tue", slots: [4, 6, 9, 8, 7, 5, 3] },
    { day: "Wed", slots: [2, 4, 7, 9, 8, 6, 4] },
    { day: "Thu", slots: [5, 7, 9, 8, 6, 4, 2] },
    { day: "Fri", slots: [3, 5, 8, 7, 9, 6, 3] },
    { day: "Sat", slots: [1, 2, 3, 4, 3, 2, 1] },
    { day: "Sun", slots: [1, 1, 2, 3, 2, 1, 1] },
  ];

  const weeks = ["W1", "W2", "W3", "W4", "W5", "W6", "W7"];

  function heatColor(v: number) {
    if (v >= 9) return "bg-blue-600";
    if (v >= 7) return "bg-blue-400";
    if (v >= 5) return "bg-blue-200";
    if (v >= 3) return "bg-blue-100";
    return "bg-gray-100";
  }

  return (
    <main className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics Hub</h1>
        <p className="text-gray-500 text-sm mt-1">Track performance across all your bots</p>
      </div>

      {/* Primary Metrics */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Bot Runs",    value: "24,300", change: "+12%",  up: true,  color: "text-indigo-600" },
          { label: "Avg Response Time", value: "1.4s",   change: "-8%",   up: true,  color: "text-emerald-600" },
          { label: "Active Users",      value: "1,280",  change: "+5%",   up: true,  color: "text-purple-600" },
          { label: "Error Rate",        value: "0.9%",   change: "-0.3%", up: true,  color: "text-orange-600" },
        ].map((m) => (
          <div key={m.label} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <div className={`text-3xl font-bold ${m.color} mb-1`}>{m.value}</div>
            <div className="text-gray-600 text-sm font-medium">{m.label}</div>
            <div className="text-xs text-emerald-500 mt-2 font-semibold">{m.change} this month</div>
          </div>
        ))}
      </section>

      {/* 30-Day Activity Heatmap */}
      <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">30-Day Activity Heatmap</h2>
        <div className="overflow-x-auto">
          <div className="flex gap-1 mb-1 ml-10">
            {weeks.map((w) => (
              <div key={w} className="w-8 text-center text-xs text-gray-400">{w}</div>
            ))}
          </div>
          {heatmap.map((row) => (
            <div key={row.day} className="flex items-center gap-1 mb-1">
              <div className="w-8 text-xs text-gray-500 text-right pr-2">{row.day}</div>
              {row.slots.map((v, i) => (
                <div
                  key={i}
                  title={`${v} runs`}
                  className={`w-8 h-8 rounded ${heatColor(v)}`}
                />
              ))}
            </div>
          ))}
          <div className="flex items-center gap-2 mt-4 ml-10">
            <span className="text-xs text-gray-400">Less</span>
            {["bg-gray-100","bg-blue-100","bg-blue-200","bg-blue-400","bg-blue-600"].map((c) => (
              <div key={c} className={`w-4 h-4 rounded ${c}`} />
            ))}
            <span className="text-xs text-gray-400">More</span>
          </div>
        </div>
      </section>

      {/* Top Performing Bots */}
      <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Top Performing Bots</h2>
        <div className="space-y-5">
          {topBots.map((bot) => (
            <div key={bot.name}>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-medium text-gray-800">{bot.name}</span>
                <span className="text-gray-500">{bot.runs} runs</span>
              </div>
              <div className="w-full bg-gray-100 h-2.5 rounded-full">
                <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: `${bot.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 12-Month ROI Projection */}
      <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">12-Month ROI Projection</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { amount: "£12,890",  label: "Current Month", border: "border-emerald-500", text: "text-emerald-600" },
            { amount: "£38,670",  label: "3 Months",      border: "border-purple-500",  text: "text-purple-600" },
            { amount: "£77,340",  label: "6 Months",      border: "border-indigo-600",  text: "text-indigo-600" },
            { amount: "£154,680", label: "12 Months",     border: "border-orange-500",  text: "text-orange-600" },
          ].map((item) => (
            <div key={item.label} className={`border-2 ${item.border} rounded-2xl p-6 text-center bg-gray-50`}>
              <div className={`text-2xl font-bold ${item.text}`}>{item.amount}</div>
              <div className="text-sm text-gray-500 mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

    </main>

  );
}
