export default function HomePage({ navigate }) {
  return (
    <>
      {/* BEGIN: MainHeader */}
      <header className="w-full py-4 px-8 flex justify-between items-center border-b border-gray-800 bg-black">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <img
            alt="Solobotagency Logo"
            className="h-16 w-auto object-contain"
            data-purpose="logo"
            src="https://lh3.googleusercontent.com/aida/ADBb0ugJ5dk_VBglM60UkDEQ4axOSA0uh5auZNpnK7o_2qMeT0gHYIvhxshKNfs7g-AI-yFvC67qu04lMIh3MQvAxyL4dpgvj-D7IlISvZM8dMp3FqWTOtoV4GXhnzuQ7fHuZHM3pf7Jb5-GibNtNo1K_DnO73WCjFX68ethRsN0t9yq8Jy3OYvXrN3UrpcItYd-JA9lwxjOxX_smF8NBNBXa3vDXSs0OZzviiuHPuYwoH6UTxXVQHnFw8H4Vtx-xmL2edgXCw6H_2xaLg"
          />
          <span className="text-xl font-extrabold tracking-tighter">SOLOBOTAGENCY</span>
        </div>
        <nav className="flex items-center gap-8">
          <button
            className="text-sm font-medium hover:text-purple-400 transition-colors bg-transparent border-none cursor-pointer text-white"
            onClick={() => navigate('dashboard')}
          >
            Dashboard
          </button>
          <button
            className="gradient-button px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide border-none cursor-pointer text-white"
            onClick={() => navigate('signup')}
          >
            GET STARTED
          </button>
        </nav>
      </header>
      {/* END: MainHeader */}

      <main>
        {/* BEGIN: HeroSection */}
        <section className="pt-24 pb-12 px-4 text-center max-w-6xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-gray-900 border border-gray-800 px-4 py-1.5 rounded-full mb-12">
            <span className="text-orange-500 text-xs">⚡</span>
            <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">
              AI-Powered Automation Platform
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-6xl md:text-7xl font-extrabold mb-8 tracking-tight">
            Automate Everything.
            <br />
            <span className="block mt-2">Scale Solo.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl text-muted max-w-2xl mx-auto mb-12 leading-relaxed">
            Deploy intelligent bots that handle your operations 24/7. No team needed. Just you and
            an army of automation.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-20">
            <button
              className="gradient-button px-10 py-4 rounded-full text-lg font-bold border-none cursor-pointer text-white"
              onClick={() => navigate('signup')}
            >
              Start Free Trial
            </button>
            <button
              className="bg-gray-900 border border-gray-800 px-10 py-4 rounded-full text-lg font-bold hover:bg-gray-800 transition-colors cursor-pointer text-white"
              onClick={() => navigate('pricing')}
            >
              View Pricing
            </button>
          </div>

          {/* Network Status Dashboard Container */}
          <div className="card-dark rounded-3xl p-8 max-w-5xl mx-auto mb-32 relative overflow-hidden shadow-2xl">
            <div className="flex items-center justify-center gap-2 mb-10">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">
                Live Network Status
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left px-4">
              {/* Success Rate */}
              <div className="flex items-center gap-4">
                <div className="text-emerald-500">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-muted uppercase">Success Rate</p>
                  <p className="text-3xl font-bold">99.1%</p>
                </div>
              </div>

              {/* Compute Credits */}
              <div className="flex items-center gap-4 border-l border-gray-800 pl-8">
                <div className="text-blue-500">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-muted uppercase">Compute Credits</p>
                  <p className="text-3xl font-bold">8,432</p>
                </div>
              </div>

              {/* Total Runs */}
              <div className="flex items-center gap-4 border-l border-gray-800 pl-8">
                <div className="text-blue-400">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-muted uppercase">Total Runs This Month</p>
                  <p className="text-3xl font-bold">8,500</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* END: HeroSection */}

        {/* BEGIN: ValueProps */}
        <section className="py-20 px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="card-dark rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <svg
                  className="w-6 h-6 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tight">
                Predictable Performance
              </h3>
              <p className="text-muted leading-relaxed">
                Deploy pre-trained agents designed for specific operational outcomes.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card-dark rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <svg
                  className="w-6 h-6 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tight">
                Enterprise-Grade Control
              </h3>
              <p className="text-muted leading-relaxed">
                Human-in-the-loop protocols ensure every AI action is monitored.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card-dark rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <svg
                  className="w-6 h-6 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tight">
                Autonomous Reliability
              </h3>
              <p className="text-muted leading-relaxed">
                Your digital workforce operates 24/7 within strict, cost-predictable usage caps.
              </p>
            </div>
          </div>
        </section>
        {/* END: ValueProps */}

        {/* BEGIN: AutomationInAction */}
        <section className="py-24 bg-black">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h2 className="text-5xl font-black mb-6 uppercase italic tracking-tighter">
              Automation in Action
            </h2>
            <p className="text-muted text-xl mb-16">
              Chain bots together to create powerful automated workflows
            </p>

            {/* Workflow Display */}
            <div className="card-dark rounded-3xl p-10 text-left mb-8 shadow-inner">
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-3">
                  <span className="text-emerald-400">⚡</span>
                  <h4 className="text-2xl font-bold">Lead to CRM Pipeline</h4>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                  <span className="text-xs font-semibold text-emerald-500 uppercase">Active</span>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
                {/* Trigger Card */}
                <div className="flex-1 bg-gray-900/50 border border-gray-800 p-6 rounded-xl w-full">
                  <div className="flex gap-4 items-start">
                    <div className="bg-blue-900/30 p-3 rounded-lg text-blue-400">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-muted font-bold tracking-widest mb-1">
                        Trigger
                      </p>
                      <p className="text-lg font-bold">New lead scraped</p>
                      <p className="text-sm text-muted mt-2">Bot detects new contact data</p>
                    </div>
                  </div>
                </div>

                <div className="text-gray-700">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </div>

                {/* Action Card */}
                <div className="flex-1 bg-gray-900/50 border border-gray-800 p-6 rounded-xl w-full">
                  <div className="flex gap-4 items-start">
                    <div className="bg-emerald-900/30 p-3 rounded-lg text-emerald-400">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-muted font-bold tracking-widest mb-1">
                        Action
                      </p>
                      <p className="text-lg font-bold">Add to Salesforce</p>
                      <p className="text-sm text-muted mt-2">Automatically syncs to CRM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center border-t border-gray-800 pt-6">
                <div className="flex gap-6 text-sm text-muted">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                    234 runs
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                    99.2% success rate
                  </div>
                </div>
                <a className="text-blue-500 font-bold text-sm hover:underline" href="#">
                  Create Similar Workflow
                </a>
              </div>
            </div>

            {/* Smaller Sequence Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card-dark rounded-2xl p-6 flex items-start gap-4">
                <div className="p-3 bg-gray-900 rounded-lg text-blue-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <div className="text-left">
                  <h5 className="font-bold">Email Follow-up Sequence</h5>
                  <p className="text-xs text-muted mb-4">Contact imported → Send email series</p>
                  <div className="text-[10px] text-muted uppercase">
                    156 runs • <span className="text-emerald-500">Active</span>
                  </div>
                </div>
              </div>

              <div className="card-dark rounded-2xl p-6 flex items-start gap-4">
                <div className="p-3 bg-gray-900 rounded-lg text-gray-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <div className="text-left">
                  <h5 className="font-bold">Slack Notifications</h5>
                  <p className="text-xs text-muted mb-4">
                    Bot error detected → Send Slack message
                  </p>
                  <div className="text-[10px] text-muted uppercase">
                    89 runs • <span className="text-red-500">Paused</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* END: AutomationInAction */}

        {/* BEGIN: PricingHeader */}
        <section className="py-20 text-center">
          <h2 className="text-7xl font-bold mb-4 tracking-tighter">Pricing for Autonomy</h2>
          <p className="text-muted text-xl mb-12">Infrastructure-Safe Pricing</p>

          {/* Toggle Container */}
          <div className="inline-flex items-center bg-gray-950 p-1.5 rounded-full border border-gray-900 mb-20">
            <button className="gradient-button px-8 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest border-none cursor-pointer text-white">
              Monthly
            </button>
            <button className="px-8 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white bg-transparent border-none cursor-pointer">
              Yearly
            </button>
          </div>
        </section>
        {/* END: PricingHeader */}

        {/* BEGIN: PricingCards */}
        <section className="pb-32 px-4 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Starter Plan */}
            <div className="card-dark rounded-3xl p-10 flex flex-col min-h-[600px] border-t-4 border-t-purple-900">
              <p className="text-[10px] font-bold text-purple-600 uppercase tracking-widest mb-4">
                1 Concurrent Thread
              </p>
              <h3 className="text-4xl font-black mb-8 italic uppercase">Starter</h3>
              <div className="flex items-baseline gap-2 mb-10">
                <span className="text-6xl font-black">£29</span>
                <span className="text-muted font-bold text-lg">/MONTH</span>
              </div>
              <ul className="space-y-6 mb-auto">
                {[
                  { label: '20 daily runs', sub: 'Infrastructure Cap' },
                  { label: '1 concurrent thread', sub: 'Processing Limit' },
                  { label: 'human-reviewed execution', sub: 'Control Level' },
                ].map(({ label, sub }) => (
                  <li key={label} className="flex items-start gap-4">
                    <span className="mt-1 p-1 bg-purple-900/30 rounded text-purple-400">
                      <svg
                        className="w-3 h-3"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M5 13l4 4L19 7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="3"
                        />
                      </svg>
                    </span>
                    <div>
                      <p className="text-sm font-bold">{label}</p>
                      <p className="text-[10px] text-muted uppercase tracking-wider">{sub}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-12 text-center">
                <button className="w-full bg-white text-black py-4 rounded-full font-black text-sm uppercase tracking-widest hover:bg-gray-200 transition-colors mb-4 cursor-pointer">
                  Start Building Now
                </button>
                <p className="text-[10px] text-muted uppercase font-bold tracking-widest">
                  7-Day Trial Available
                </p>
              </div>
            </div>

            {/* Pro Plan */}
            <div className="card-dark rounded-3xl p-10 flex flex-col min-h-[600px] border-t-4 border-t-purple-700">
              <p className="text-[10px] font-bold text-purple-600 uppercase tracking-widest mb-4">
                3 Concurrent Threads
              </p>
              <h3 className="text-4xl font-black mb-8 italic uppercase">Pro</h3>
              <div className="flex items-baseline gap-2 mb-10">
                <span className="text-6xl font-black">£99</span>
                <span className="text-muted font-bold text-lg">/MONTH</span>
              </div>
              <ul className="space-y-6 mb-auto">
                {[
                  { label: '150 daily runs', sub: 'Infrastructure Cap' },
                  { label: '3 concurrent threads', sub: 'Processing Limit' },
                  { label: 'semi-autonomous operation', sub: 'Control Level' },
                ].map(({ label, sub }) => (
                  <li key={label} className="flex items-start gap-4">
                    <span className="mt-1 p-1 bg-purple-900/30 rounded text-purple-400">
                      <svg
                        className="w-3 h-3"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M5 13l4 4L19 7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="3"
                        />
                      </svg>
                    </span>
                    <div>
                      <p className="text-sm font-bold">{label}</p>
                      <p className="text-[10px] text-muted uppercase tracking-wider">{sub}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-12 text-center">
                <button className="w-full bg-white text-black py-4 rounded-full font-black text-sm uppercase tracking-widest hover:bg-gray-200 transition-colors mb-4 cursor-pointer">
                  Start Building Now
                </button>
                <p className="text-[10px] text-muted uppercase font-bold tracking-widest">
                  7-Day Trial Available
                </p>
              </div>
            </div>

            {/* Pro Max Plan */}
            <div className="card-dark rounded-3xl p-10 flex flex-col min-h-[600px] border-t-4 border-t-purple-500">
              <p className="text-[10px] font-bold text-purple-600 uppercase tracking-widest mb-4">
                10 Concurrent Threads
              </p>
              <h3 className="text-4xl font-black mb-8 italic uppercase">Pro Max</h3>
              <div className="flex items-baseline gap-2 mb-10">
                <span className="text-6xl font-black">£249</span>
                <span className="text-muted font-bold text-lg">/MONTH</span>
              </div>
              <ul className="space-y-6 mb-auto">
                {[
                  { label: '600 daily runs', sub: 'Infrastructure Cap' },
                  { label: '10 concurrent threads', sub: 'Processing Limit' },
                  { label: 'full operational autonomy', sub: 'Control Level' },
                ].map(({ label, sub }) => (
                  <li key={label} className="flex items-start gap-4">
                    <span className="mt-1 p-1 bg-purple-900/30 rounded text-purple-400">
                      <svg
                        className="w-3 h-3"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M5 13l4 4L19 7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="3"
                        />
                      </svg>
                    </span>
                    <div>
                      <p className="text-sm font-bold">{label}</p>
                      <p className="text-[10px] text-muted uppercase tracking-wider">{sub}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-12 text-center">
                <button className="w-full bg-white text-black py-4 rounded-full font-black text-sm uppercase tracking-widest hover:bg-gray-200 transition-colors mb-4 cursor-pointer">
                  Start Building Now
                </button>
                <p className="text-[10px] text-muted uppercase font-bold tracking-widest">
                  7-Day Trial Available
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* END: PricingCards */}

        {/* BEGIN: SecuritySection */}
        <section className="py-24 bg-black">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <p className="text-muted text-sm mb-20">
              All plans include 7-day free trial. No credit card required.
            </p>
            <h2 className="text-6xl font-extrabold mb-4 tracking-tight">
              Enterprise-Grade Security
            </h2>
            <p className="text-muted text-xl mb-24">
              Built with security and reliability at the core
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {/* Two-Factor Authentication */}
              <div className="card-dark rounded-2xl p-10 flex flex-col gap-6">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-emerald-950/30 rounded-full flex items-center justify-center text-emerald-500">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold">Two-Factor Authentication</h4>
                    <p className="text-emerald-500 text-sm font-semibold uppercase tracking-wider">
                      Enabled by Default
                    </p>
                  </div>
                </div>
                <p className="text-muted leading-relaxed">
                  Protect your bot workforce with industry-standard 2FA. Every login is secured,
                  every action is verified.
                </p>
              </div>

              {/* Real-Time Monitoring */}
              <div className="card-dark rounded-2xl p-10 flex flex-col gap-6">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-blue-950/30 rounded-full flex items-center justify-center text-blue-500">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold">Real-Time Monitoring</h4>
                    <p className="text-muted text-sm font-semibold uppercase tracking-wider">
                      24/7 Oversight
                    </p>
                  </div>
                </div>
                <p className="text-muted leading-relaxed">
                  Get instant alerts on bot failures, usage warnings, and weekly performance
                  reports. Stay in control, always.
                </p>
              </div>

              {/* Infrastructure Monitoring */}
              <div className="card-dark rounded-2xl p-10 flex flex-col gap-6">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-blue-900/30 rounded-full flex items-center justify-center text-blue-400">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold">Infrastructure Monitoring</h4>
                    <p className="text-muted text-sm font-semibold uppercase tracking-wider">
                      Complete Visibility
                    </p>
                  </div>
                </div>
                <p className="text-muted leading-relaxed">
                  Track CPU, memory, and network usage in real-time. Optimize performance with
                  detailed logs and metrics.
                </p>
              </div>

              {/* 99.1% Uptime Guarantee */}
              <div className="card-dark rounded-2xl p-10 flex flex-col gap-6">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-emerald-950/30 rounded-full flex items-center justify-center text-emerald-500">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold">99.1% Uptime Guarantee</h4>
                    <p className="text-emerald-500 text-sm font-semibold uppercase tracking-wider">
                      Production-Ready
                    </p>
                  </div>
                </div>
                <p className="text-muted leading-relaxed">
                  Mission-critical reliability backed by distributed infrastructure. Your bots run
                  when you need them, where you need them.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* END: SecuritySection */}
      </main>

      {/* BEGIN: Footer */}
      <footer className="py-12 border-t border-gray-900 text-center">
        <p className="text-xs text-muted font-medium tracking-widest uppercase">
          © 2024 SOLOBOTAGENCY. All rights reserved.
        </p>
      </footer>
      {/* END: Footer */}
    </>
  )
}
