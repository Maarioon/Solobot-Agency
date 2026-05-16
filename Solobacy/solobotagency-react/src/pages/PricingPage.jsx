// PricingPage background overrides body to #05070a per original
const CheckIcon = () => (
  <svg className="w-3 h-3 text-[#6366f1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
  </svg>
)

const plans = [
  {
    threads: '1 Concurrent Thread',
    name: 'STARTER',
    price: '£29',
    features: [
      { label: '20 daily runs', sub: 'Infrastructure Cap' },
      { label: '1 concurrent thread', sub: 'Processing Limit' },
      { label: 'human-reviewed execution', sub: 'Control Level' },
    ],
    featured: false,
    dataPurpose: 'starter-plan',
  },
  {
    threads: '3 Concurrent Threads',
    name: 'PRO',
    price: '£99',
    features: [
      { label: '150 daily runs', sub: 'Infrastructure Cap' },
      { label: '3 concurrent threads', sub: 'Processing Limit' },
      { label: 'semi-autonomous operation', sub: 'Control Level' },
    ],
    featured: true,
    dataPurpose: 'pro-plan',
  },
  {
    threads: '10 Concurrent Threads',
    name: 'PRO MAX',
    price: '£249',
    features: [
      { label: '600 daily runs', sub: 'Infrastructure Cap' },
      { label: '10 concurrent threads', sub: 'Processing Limit' },
      { label: 'full operational autonomy', sub: 'Control Level' },
    ],
    featured: false,
    dataPurpose: 'pro-max-plan',
  },
]

export default function PricingPage({ navigate }) {
  return (
    <div className="bg-[#05070a] text-white antialiased min-h-screen">
      {/* BEGIN: MainHeaderSection */}
      <header className="w-full" data-purpose="header-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Navigation Bar */}
          <nav className="flex items-center justify-between py-6" data-purpose="navigation">
            <div className="flex items-center space-x-2">
              {/* Logo — matches original */}
              <div className="bg-[#1a2e35] p-2 rounded-md flex flex-col items-center justify-center w-12 h-12">
                <div className="w-4 h-4 border border-white/40 rounded-full flex items-center justify-center">
                  <div className="w-1 h-1 bg-white rounded-full"></div>
                </div>
                <span className="text-[6px] font-bold text-white mt-1 leading-tight text-center">
                  SoloBot
                  <br />
                  AGENCY
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight">
                  SOLO<span className="text-[#4ade80]">BOT</span>
                </span>
                <span className="text-[10px] tracking-widest text-gray-400 uppercase">Agency</span>
              </div>
            </div>

            <div className="flex items-center space-x-8">
              <button
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors bg-transparent border-none cursor-pointer"
                onClick={() => navigate('dashboard')}
              >
                Dashboard
              </button>
              <button
                className="bg-[#2563eb] hover:bg-blue-600 px-8 py-3 rounded-full text-sm font-bold transition-all border-none cursor-pointer text-white"
                data-purpose="sign-up-button"
                onClick={() => navigate('signup')}
              >
                Sign Up
              </button>
            </div>
          </nav>

          {/* Hero Heading */}
          <div className="py-20 text-center" data-purpose="hero-content">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-gray-400 font-light">
              Choose the plan that scales with your ambitions
            </p>
          </div>
        </div>
      </header>
      {/* END: MainHeaderSection */}

      {/* BEGIN: PricingTiersSection */}
      <section className="w-full pb-12" data-purpose="pricing-plans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {plans.map((plan) => (
              <div
                key={plan.name}
                data-purpose={plan.dataPurpose}
                className={
                  plan.featured
                    ? 'relative bg-[#0b1018] border-2 border-[#6366f1] rounded-3xl p-8 flex flex-col scale-105 z-10'
                    : 'bg-[#0b1018] border border-gray-800 rounded-3xl p-8 flex flex-col'
                }
              >
                {/* Popular Badge — Pro only */}
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#6366f1] text-white text-[10px] font-black px-6 py-1.5 rounded-full uppercase tracking-widest">
                    Popular
                  </div>
                )}

                <span className="text-[10px] font-bold text-[#6366f1] uppercase tracking-widest mb-4">
                  {plan.threads}
                </span>
                <h2 className="text-3xl font-black mb-6">{plan.name}</h2>

                <div className="flex items-baseline mb-10">
                  <span className="text-6xl font-bold">{plan.price}</span>
                  <span className="text-gray-500 ml-2 font-medium">/MONTH</span>
                </div>

                <ul className="space-y-8 flex-grow mb-12">
                  {plan.features.map(({ label, sub }) => (
                    <li key={label} className="flex items-start">
                      <div className="flex-shrink-0 w-5 h-5 bg-[#6366f1]/20 rounded-full flex items-center justify-center mt-1">
                        <CheckIcon />
                      </div>
                      <div className="ml-4">
                        <p className="font-bold text-gray-100">{label}</p>
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest">{sub}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="text-center">
                  {plan.featured ? (
                    <button className="w-full bg-[#6366f1] text-white font-black py-5 rounded-3xl hover:bg-indigo-700 transition-colors uppercase tracking-tight text-lg shadow-lg shadow-indigo-500/20 border-none cursor-pointer">
                      Start Building Now
                    </button>
                  ) : (
                    <button className="w-full bg-white text-black font-black py-5 rounded-3xl hover:bg-gray-200 transition-colors uppercase tracking-tight text-lg border-none cursor-pointer">
                      Start Building Now
                    </button>
                  )}
                  <p className="text-[10px] text-gray-500 mt-4 uppercase tracking-widest">
                    7-Day Trial Available
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* END: PricingTiersSection */}

      {/* BEGIN: FooterNoteSection */}
      <footer className="w-full py-20" data-purpose="footer-info">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-2xl md:text-3xl text-gray-300 font-light tracking-tight">
            All plans include 7-day free trial. No credit card required.
          </p>
        </div>
      </footer>
      {/* END: FooterNoteSection */}
    </div>
  )
}
