'use client'

import React from 'react'

export default function PricingPage() {
  return (
    <div className="bg-[#05070a] text-white antialiased">

      {/* BEGIN: MainHeaderSection */}
      {/* This section combines the branding, navigation, and the primary pricing heading */}
      <header className="w-full" data-purpose="header-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Navigation Bar */}
          <nav className="flex items-center justify-between py-6" data-purpose="navigation">
            <div className="flex items-center space-x-2">
              {/* Logo Placeholder based on IMAGE_3 content */}
              <div className="bg-[#1a2e35] p-2 rounded-md flex flex-col items-center justify-center w-12 h-12">
                <div className="w-4 h-4 border border-white/40 rounded-full flex items-center justify-center">
                  <div className="w-1 h-1 bg-white rounded-full"></div>
                </div>
                <span className="text-[6px] font-bold text-white mt-1 leading-tight text-center">
                  SoloBot<br />AGENCY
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
              <a className="text-sm font-medium text-gray-300 hover:text-white transition-colors" href="#">
                Dashboard
              </a>
              <a
                className="bg-[#2563eb] hover:bg-blue-600 px-8 py-3 rounded-full text-sm font-bold transition-all"
                data-purpose="sign-up-button"
                href="#"
              >
                Sign Up
              </a>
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
      {/* This section displays the three pricing plans: Starter, Pro, and Pro Max */}
      <section className="w-full pb-12" data-purpose="pricing-plans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">

            {/* Starter Plan */}
            <div className="bg-[#0b1018] border border-gray-800 rounded-3xl p-8 flex flex-col" data-purpose="starter-plan">
              <span className="text-[10px] font-bold text-[#6366f1] uppercase tracking-widest mb-4">
                1 Concurrent Thread
              </span>
              <h2 className="text-3xl font-black mb-6">STARTER</h2>
              <div className="flex items-baseline mb-10">
                <span className="text-6xl font-bold">£29</span>
                <span className="text-gray-500 ml-2 font-medium">/MONTH</span>
              </div>
              <ul className="space-y-8 flex-grow mb-12">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-[#6366f1]/20 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-3 h-3 text-[#6366f1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="font-bold text-gray-100">20 daily runs</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">Infrastructure Cap</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-[#6366f1]/20 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-3 h-3 text-[#6366f1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="font-bold text-gray-100">1 concurrent thread</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">Processing Limit</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-[#6366f1]/20 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-3 h-3 text-[#6366f1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="font-bold text-gray-100">human-reviewed execution</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">Control Level</p>
                  </div>
                </li>
              </ul>
              <div className="text-center">
                <button onClick={() => window.location.href='/sign-up'} className="w-full bg-white text-black font-black py-5 rounded-3xl hover:bg-gray-200 transition-colors uppercase tracking-tight text-lg">
                  Start Building Now
                </button>
                <p className="text-[10px] text-gray-500 mt-4 uppercase tracking-widest">7-Day Trial Available</p>
              </div>
            </div>

            {/* Pro Plan (Featured) */}
            <div className="relative bg-[#0b1018] border-2 border-[#6366f1] rounded-3xl p-8 flex flex-col scale-105 z-10" data-purpose="pro-plan">
              {/* Popular Badge */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#6366f1] text-white text-[10px] font-black px-6 py-1.5 rounded-full uppercase tracking-widest">
                Popular
              </div>
              <span className="text-[10px] font-bold text-[#6366f1] uppercase tracking-widest mb-4">
                3 Concurrent Threads
              </span>
              <h2 className="text-3xl font-black mb-6">PRO</h2>
              <div className="flex items-baseline mb-10">
                <span className="text-6xl font-bold">£99</span>
                <span className="text-gray-500 ml-2 font-medium">/MONTH</span>
              </div>
              <ul className="space-y-8 flex-grow mb-12">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-[#6366f1]/20 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-3 h-3 text-[#6366f1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="font-bold text-gray-100">150 daily runs</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">Infrastructure Cap</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-[#6366f1]/20 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-3 h-3 text-[#6366f1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="font-bold text-gray-100">3 concurrent threads</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">Processing Limit</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-[#6366f1]/20 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-3 h-3 text-[#6366f1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="font-bold text-gray-100">semi-autonomous operation</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">Control Level</p>
                  </div>
                </li>
              </ul>
              <div className="text-center">
                <button onClick={() => window.location.href='/sign-up'} className="w-full bg-[#6366f1] text-white font-black py-5 rounded-3xl hover:bg-indigo-700 transition-colors uppercase tracking-tight text-lg shadow-lg shadow-indigo-500/20">
                  Start Building Now
                </button>
                <p className="text-[10px] text-gray-500 mt-4 uppercase tracking-widest">7-Day Trial Available</p>
              </div>
            </div>

            {/* Pro Max Plan */}
            <div className="bg-[#0b1018] border border-gray-800 rounded-3xl p-8 flex flex-col" data-purpose="pro-max-plan">
              <span className="text-[10px] font-bold text-[#6366f1] uppercase tracking-widest mb-4">
                10 Concurrent Threads
              </span>
              <h2 className="text-3xl font-black mb-6">PRO MAX</h2>
              <div className="flex items-baseline mb-10">
                <span className="text-6xl font-bold">£249</span>
                <span className="text-gray-500 ml-2 font-medium">/MONTH</span>
              </div>
              <ul className="space-y-8 flex-grow mb-12">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-[#6366f1]/20 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-3 h-3 text-[#6366f1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="font-bold text-gray-100">600 daily runs</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">Infrastructure Cap</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-[#6366f1]/20 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-3 h-3 text-[#6366f1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="font-bold text-gray-100">10 concurrent threads</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">Processing Limit</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-5 h-5 bg-[#6366f1]/20 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-3 h-3 text-[#6366f1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="font-bold text-gray-100">full operational autonomy</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">Control Level</p>
                  </div>
                </li>
              </ul>
              <div className="text-center">
                <button onClick={() => window.location.href='/sign-up'} className="w-full bg-white text-black font-black py-5 rounded-3xl hover:bg-gray-200 transition-colors uppercase tracking-tight text-lg">
                  Start Building Now
                </button>
                <p className="text-[10px] text-gray-500 mt-4 uppercase tracking-widest">7-Day Trial Available</p>
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* END: PricingTiersSection */}

      {/* BEGIN: FooterNoteSection */}
      {/* This section contains the final disclaimer and informational text */}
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
