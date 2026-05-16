const blueprints = [
  { name: "Lead Generation Suite",    category: "Sales",      price: "£29", rating: "4.9", installs: "2.3k" },
  { name: "Customer Support Bot",     category: "Support",    price: "£19", rating: "4.8", installs: "3.1k" },
  { name: "Email Outreach Sequence",  category: "Marketing",  price: "£24", rating: "4.7", installs: "1.8k" },
  { name: "Social Media Scheduler",   category: "Marketing",  price: "Free", rating: "4.6", installs: "5.2k" },
  { name: "Invoice & Billing Bot",    category: "Finance",    price: "£39", rating: "4.9", installs: "987" },
  { name: "Onboarding Flow Builder",  category: "HR",         price: "£15", rating: "4.5", installs: "1.2k" },
];

const categoryColors: Record<string, string> = {
  Sales:     "bg-blue-50 text-blue-600",
  Support:   "bg-emerald-50 text-emerald-600",
  Marketing: "bg-purple-50 text-purple-600",
  Finance:   "bg-orange-50 text-orange-600",
  HR:        "bg-pink-50 text-pink-600",
};

export default function MarketplacePage() {
  return (
    <main className="space-y-8">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Marketplace</h1>
          <p className="text-gray-500 text-sm mt-1">Discover and install pre-built bot blueprints</p>
        </div>
        <input
          type="text"
          placeholder="Search blueprints..."
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-700 w-56 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Available Blueprints", value: "48",    icon: "🧩" },
          { label: "Total Installs",       value: "14.6k", icon: "⬇️" },
          { label: "Avg Rating",           value: "4.8 ★", icon: "⭐" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex items-center gap-4">
            <span className="text-3xl">{s.icon}</span>
            <div>
              <div className="text-2xl font-bold text-gray-900">{s.value}</div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </div>
          </div>
        ))}
      </section>

      {/* Featured Blueprints */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Featured Blueprints</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blueprints.map((bp) => (
            <div key={bp.name} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col gap-4 hover:shadow-md transition">
              <div className="flex items-start justify-between">
                <div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[bp.category]}`}>
                    {bp.category}
                  </span>
                  <h3 className="text-sm font-semibold text-gray-900 mt-2">{bp.name}</h3>
                </div>
                <span className="text-sm font-bold text-gray-800">{bp.price}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>⭐ {bp.rating}</span>
                <span>{bp.installs} installs</span>
              </div>
              <button className="w-full mt-auto bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-2 rounded-lg transition">
                Install Blueprint
              </button>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
