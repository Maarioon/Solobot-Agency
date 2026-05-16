'use client'

import React, { useState } from 'react'


export default function HomePage() {
  const [billing, setBilling] = useState('monthly')

  return (
    <div className="antialiased">

      {/* BEGIN: MainHeader */}
      <header className="w-full px-10 py-5 flex items-center justify-between bg-[#050d18] border-b border-[#0f1720]">
        <div className="flex items-center gap-4">
          <div className="bg-black p-3 rounded-lg flex items-center justify-center">
            <img src="/assets/3414f02e-7cd0-4f26-8bfc-8ba90db0a606.png" alt="Solobotagency Logo" className="h-12 w-12 object-contain" />
          </div>
          <span className="text-white text-lg font-semibold tracking-wide">SOLOBOTAGENCY</span>
        </div>
        <nav className="flex items-center gap-10">
          <a href="#" className="text-sm text-gray-300 hover:text-white transition">Dashboard</a>
          <button onClick={() => window.location.href='/sign-up'} className="px-6 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-purple-500 to-indigo-500 hover:opacity-90 transition">
            GET STARTED
          </button>
        </nav>
      </header>
      {/* END: MainHeader */}

      <main>

        {/* BEGIN: HeroSection */}
        <section className="pt-24 pb-12 px-4 text-center max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-gray-900 border border-gray-800 px-4 py-1.5 rounded-full mb-12">
            <span className="text-orange-500 text-xs">⚡</span>
            <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">AI-Powered Automation Platform</span>
          </div>
          <h1 className="text-white font-bold text-6xl leading-tight mb-6">
            Automate Everything.<br />Scale Solo.
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto mb-12 leading-relaxed">
            Deploy intelligent bots that handle your operations 24/7. No team needed. Just you and an army of automation.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-20">
            <button onClick={() => window.location.href='/sign-up'} className="gradient-button px-10 py-4 rounded-full text-lg font-bold">
              Start Free Trial
            </button>
            <button
  onClick={() => window.location.href='/pricing'}
  className="bg-gray-900 border border-gray-800 px-10 py-4 rounded-full text-lg font-bold hover:bg-gray-800 transition-colors">
  View Pricing
</button>
          </div>
          <div className="card-dark rounded-3xl p-8 max-w-5xl mx-auto mb-32 relative overflow-hidden shadow-2xl">
            <div className="flex items-center justify-center gap-2 mb-10">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Live Network Status</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left px-4">
              <div className="flex items-center gap-4">
                <div className="text-emerald-500">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-muted uppercase">Success Rate</p>
                  <p className="text-3xl font-bold">99.1%</p>
                </div>
              </div>
              <div className="flex items-center gap-4 border-l border-gray-800 pl-8">
                <div className="text-blue-500">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-muted uppercase">Compute Credits</p>
                  <p className="text-3xl font-bold">8,432</p>
                </div>
              </div>
              <div className="flex items-center gap-4 border-l border-gray-800 pl-8">
                <div className="text-blue-400">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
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
            <div className="card-dark rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tight">Predictable Performance</h3>
              <p className="text-muted leading-relaxed">Deploy pre-trained agents designed for specific operational outcomes.</p>
            </div>
            <div className="card-dark rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tight">Enterprise-Grade Control</h3>
              <p className="text-muted leading-relaxed">Human-in-the-loop protocols ensure every AI action is monitored.</p>
            </div>
            <div className="card-dark rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tight">Autonomous Reliability</h3>
              <p className="text-muted leading-relaxed">Your digital workforce operates 24/7 within strict, cost-predictable usage caps.</p>
            </div>
          </div>
        </section>
        {/* END: ValueProps */}

        {/* BEGIN: AutomationInAction */}
        <section className="w-full bg-[#050d18] flex flex-col items-center px-8 py-24 text-center">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h2 className="text-white font-bold text-4xl tracking-widest uppercase mb-4">Automation In Action</h2>
            <p className="text-muted text-xl mb-16">Chain bots together to create powerful automated workflows</p>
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
                <div className="flex-1 bg-gray-900/50 border border-gray-800 p-6 rounded-xl w-full">
                  <div className="flex gap-4 items-start">
                    <div className="bg-blue-900/30 p-3 rounded-lg text-blue-400">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-muted font-bold tracking-widest mb-1">Trigger</p>
                      <p className="text-lg font-bold">New lead scraped</p>
                      <p className="text-sm text-muted mt-2">Bot detects new contact data</p>
                    </div>
                  </div>
                </div>
                <div className="text-gray-700">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
                <div className="flex-1 bg-gray-900/50 border border-gray-800 p-6 rounded-xl w-full">
                  <div className="flex gap-4 items-start">
                    <div className="bg-emerald-900/30 p-3 rounded-lg text-emerald-400">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-muted font-bold tracking-widest mb-1">Action</p>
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
                      <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    234 runs
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    99.2% success rate
                  </div>
                </div>
                <a className="text-blue-500 font-bold text-sm hover:underline" href="#">Create Similar Workflow</a>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card-dark rounded-2xl p-6 flex items-start gap-4">
                <div className="p-3 bg-gray-900 rounded-lg text-blue-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
                <div className="text-left">
                  <h5 className="font-bold">Email Follow-up Sequence</h5>
                  <p className="text-xs text-muted mb-4">Contact imported → Send email series</p>
                  <div className="text-[10px] text-muted uppercase">156 runs • <span className="text-emerald-500">Active</span></div>
                </div>
              </div>
              <div className="card-dark rounded-2xl p-6 flex items-start gap-4">
                <div className="p-3 bg-gray-900 rounded-lg text-gray-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
                <div className="text-left">
                  <h5 className="font-bold">Slack Notifications</h5>
                  <p className="text-xs text-muted mb-4">Bot error detected → Send Slack message</p>
                  <div className="text-[10px] text-muted uppercase">89 runs • <span className="text-red-500">Paused</span></div>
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
          <div className="inline-flex items-center bg-gray-950 p-1.5 rounded-full border border-gray-900 mb-4">
            <button
              onClick={() => setBilling('monthly')}
              className={`px-8 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition ${
                billing === 'monthly' ? 'gradient-button text-white' : 'text-gray-500 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling('yearly')}
              className={`px-8 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition ${
                billing === 'yearly' ? 'gradient-button text-white' : 'text-gray-500 hover:text-white'
              }`}
            >
              Yearly
            </button>
            {billing === 'yearly' && (
              <span className="ml-2 px-3 py-1 bg-green-900 text-green-400 text-[10px] font-bold uppercase rounded-full">
                Save 2 Months
              </span>
            )}
          </div>
          {billing === 'yearly' && (
            <p className="text-gray-400 text-sm mb-20">Save up to £498 compared to monthly billing</p>
          )}
          {billing === 'monthly' && <div className="mb-20"></div>}
        </section>
        {/* END: PricingHeader */}

        {/* BEGIN: PricingCards */}
        <section className="pb-32 px-4 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">

            {/* Starter */}
            <div className="card-dark rounded-3xl p-10 flex flex-col min-h-[600px] border-t-4 border-t-purple-900 hover:scale-105 transition-all duration-300 cursor-pointer">
              <p className="text-[10px] font-bold text-purple-600 uppercase tracking-widest mb-4">1 Concurrent Thread</p>
              <h3 className="text-4xl font-black mb-8 italic uppercase">Starter</h3>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-6xl font-black">{billing === 'monthly' ? '£29' : '£290'}</span>
                <span className="text-muted font-bold text-lg">{billing === 'monthly' ? '/MONTH' : '/YEAR'}</span>
              </div>
              {billing === 'yearly' && <p className="text-green-400 text-xs font-bold mb-6">Save £58</p>}
              {billing === 'monthly' && <div className="mb-6"></div>}
              <ul className="space-y-6 mb-auto">
                <li className="flex items-start gap-4">
                  <span className="mt-1 p-1 bg-purple-900/30 rounded text-purple-400">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" /></svg>
                  </span>
                  <div>
                    <p className="text-sm font-bold">20 daily runs</p>
                    <p className="text-[10px] text-muted uppercase tracking-wider">Infrastructure Cap</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="mt-1 p-1 bg-purple-900/30 rounded text-purple-400">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" /></svg>
                  </span>
                  <div>
                    <p className="text-sm font-bold">1 concurrent thread</p>
                    <p className="text-[10px] text-muted uppercase tracking-wider">Processing Limit</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="mt-1 p-1 bg-purple-900/30 rounded text-purple-400">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" /></svg>
                  </span>
                  <div>
                    <p className="text-sm font-bold">human-reviewed execution</p>
                    <p className="text-[10px] text-muted uppercase tracking-wider">Control Level</p>
                  </div>
                </li>
              </ul>
              <div className="mt-12 text-center">
                <button onClick={() => window.location.href='/sign-up'} className="w-full bg-white text-black py-4 rounded-full font-black text-sm uppercase tracking-widest hover:bg-gray-200 transition-colors mb-4">Start Building Now</button>
                <p className="text-[10px] text-muted uppercase font-bold tracking-widest">7-Day Trial Available</p>
              </div>
            </div>

            {/* Pro - Popular */}
            <div className="relative card-dark rounded-3xl p-10 flex flex-col min-h-[600px] border-2 border-purple-600 hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="px-4 py-1.5 bg-purple-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">Popular</span>
              </div>
              <p className="text-[10px] font-bold text-purple-600 uppercase tracking-widest mb-4">3 Concurrent Threads</p>
              <h3 className="text-4xl font-black mb-8 italic uppercase">Pro</h3>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-6xl font-black">{billing === 'monthly' ? '£99' : '£990'}</span>
                <span className="text-muted font-bold text-lg">{billing === 'monthly' ? '/MONTH' : '/YEAR'}</span>
              </div>
              {billing === 'yearly' && <p className="text-green-400 text-xs font-bold mb-6">Save £198</p>}
              {billing === 'monthly' && <div className="mb-6"></div>}
              <ul className="space-y-6 mb-auto">
                <li className="flex items-start gap-4">
                  <span className="mt-1 p-1 bg-purple-900/30 rounded text-purple-400">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" /></svg>
                  </span>
                  <div>
                    <p className="text-sm font-bold">150 daily runs</p>
                    <p className="text-[10px] text-muted uppercase tracking-wider">Infrastructure Cap</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="mt-1 p-1 bg-purple-900/30 rounded text-purple-400">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" /></svg>
                  </span>
                  <div>
                    <p className="text-sm font-bold">3 concurrent threads</p>
                    <p className="text-[10px] text-muted uppercase tracking-wider">Processing Limit</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="mt-1 p-1 bg-purple-900/30 rounded text-purple-400">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" /></svg>
                  </span>
                  <div>
                    <p className="text-sm font-bold">semi-autonomous operation</p>
                    <p className="text-[10px] text-muted uppercase tracking-wider">Control Level</p>
                  </div>
                </li>
              </ul>
              <div className="mt-12 text-center">
                <button onClick={() => window.location.href='/sign-up'} className="w-full gradient-button text-white py-4 rounded-full font-black text-sm uppercase tracking-widest hover:opacity-90 transition mb-4">Start Building Now</button>
                <p className="text-[10px] text-muted uppercase font-bold tracking-widest">7-Day Trial Available</p>
              </div>
            </div>

            {/* Pro Max */}
            <div className="card-dark rounded-3xl p-10 flex flex-col min-h-[600px] border-t-4 border-t-purple-500 hover:scale-105 transition-all duration-300 cursor-pointer">
              <p className="text-[10px] font-bold text-purple-600 uppercase tracking-widest mb-4">10 Concurrent Threads</p>
              <h3 className="text-4xl font-black mb-8 italic uppercase">Pro Max</h3>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-6xl font-black">{billing === 'monthly' ? '£249' : '£2,490'}</span>
                <span className="text-muted font-bold text-lg">{billing === 'monthly' ? '/MONTH' : '/YEAR'}</span>
              </div>
              {billing === 'yearly' && <p className="text-green-400 text-xs font-bold mb-6">Save £498</p>}
              {billing === 'monthly' && <div className="mb-6"></div>}
              <ul className="space-y-6 mb-auto">
                <li className="flex items-start gap-4">
                  <span className="mt-1 p-1 bg-purple-900/30 rounded text-purple-400">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" /></svg>
                  </span>
                  <div>
                    <p className="text-sm font-bold">600 daily runs</p>
                    <p className="text-[10px] text-muted uppercase tracking-wider">Infrastructure Cap</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="mt-1 p-1 bg-purple-900/30 rounded text-purple-400">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" /></svg>
                  </span>
                  <div>
                    <p className="text-sm font-bold">10 concurrent threads</p>
                    <p className="text-[10px] text-muted uppercase tracking-wider">Processing Limit</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="mt-1 p-1 bg-purple-900/30 rounded text-purple-400">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" /></svg>
                  </span>
                  <div>
                    <p className="text-sm font-bold">full operational autonomy</p>
                    <p className="text-[10px] text-muted uppercase tracking-wider">Control Level</p>
                  </div>
                </li>
              </ul>
              <div className="mt-12 text-center">
                <button onClick={() => window.location.href='/sign-up'} className="w-full bg-white text-black py-4 rounded-full font-black text-sm uppercase tracking-widest hover:bg-gray-200 transition-colors mb-4">Start Building Now</button>
                <p className="text-[10px] text-muted uppercase font-bold tracking-widest">7-Day Trial Available</p>
              </div>
            </div>

          </div>
          <p className="text-center text-muted text-sm mt-16">All plans include 7-day free trial. No credit card required.</p>
        </section>
        {/* END: PricingCards */}

        {/* BEGIN: SecuritySection */}
        <section className="py-24 bg-[#050d18]">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h2 className="text-6xl font-extrabold mb-4 tracking-tight">Enterprise-Grade Security</h2>
            <p className="text-muted text-xl mb-24">Built with security and reliability at the core</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="card-dark rounded-2xl p-10 flex flex-col gap-6">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-emerald-950/30 rounded-full flex items-center justify-center text-emerald-500">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold">Two-Factor Authentication</h4>
                    <p className="text-emerald-500 text-sm font-semibold uppercase tracking-wider">Enabled by Default</p>
                  </div>
                </div>
                <p className="text-muted leading-relaxed">Protect your bot workforce with industry-standard 2FA. Every login is secured, every action is verified.</p>
              </div>
              <div className="card-dark rounded-2xl p-10 flex flex-col gap-6">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-blue-950/30 rounded-full flex items-center justify-center text-blue-500">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold">Real-Time Monitoring</h4>
                    <p className="text-muted text-sm font-semibold uppercase tracking-wider">24/7 Oversight</p>
                  </div>
                </div>
                <p className="text-muted leading-relaxed">Get instant alerts on bot failures, usage warnings, and weekly performance reports. Stay in control, always.</p>
              </div>
              <div className="card-dark rounded-2xl p-10 flex flex-col gap-6">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-blue-900/30 rounded-full flex items-center justify-center text-blue-400">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold">Infrastructure Monitoring</h4>
                    <p className="text-muted text-sm font-semibold uppercase tracking-wider">Complete Visibility</p>
                  </div>
                </div>
                <p className="text-muted leading-relaxed">Track CPU, memory, and network usage in real-time. Optimize performance with detailed logs and metrics.</p>
              </div>
              <div className="card-dark rounded-2xl p-10 flex flex-col gap-6">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-emerald-950/30 rounded-full flex items-center justify-center text-emerald-500">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold">99.1% Uptime Guarantee</h4>
                    <p className="text-emerald-500 text-sm font-semibold uppercase tracking-wider">Production-Ready</p>
                  </div>
                </div>
                <p className="text-muted leading-relaxed">Mission-critical reliability backed by distributed infrastructure. Your bots run when you need them, where you need them.</p>
              </div>
            </div>
          </div>
        </section>
        {/* END: SecuritySection */}

      </main>

      {/* BEGIN: Footer */}
      <footer className="py-12 border-t border-gray-900 text-center">
        <p className="text-xs text-muted font-medium tracking-widest uppercase">
          © 2025 SOLOBOTAGENCY. All rights reserved.
        </p>
      </footer>
      {/* END: Footer */}

    </div>
  )
}