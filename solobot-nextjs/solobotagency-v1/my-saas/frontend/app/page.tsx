// app/page.tsx
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Show } from '@clerk/nextjs'
import TiltCard from '@/components/ui/TiltCard'

// ── Reusable primitives ──────────────────────────────────────────────────────

function Button({
  onClick,
  variant = 'primary',
  className = '',
  children,
}: {
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'white'
  className?: string
  children: React.ReactNode
}) {
  const base = 'px-6 py-3 rounded-xl font-bold text-sm transition'
  const variants = {
    primary: 'bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 text-white',
    secondary: 'bg-gray-800 hover:bg-gray-700 text-white border border-gray-700',
    white: 'bg-white hover:bg-gray-100 text-black',
  }
  return (
    <button onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  )
}

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-[#0f1117] border border-gray-800 p-8 rounded-2xl ${className}`}>
      {children}
    </div>
  )
}

// ── Main Page ────────────────────────────────────────────────────────────────

export default function LandingPage() {
  const router = useRouter()
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly')

  return (
    <div className="bg-[#050d18] text-white min-h-screen">

      {/* NAV */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-800 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <Image
            src="/images/3414f02e-7cd0-4f26-8bfc-8ba90db0a606.png"
            alt="Logo"
            width={36}
            height={36}
            className="rounded-lg"
          />
          <span className="font-bold text-lg">SoloBotAgency</span>
        </div>
        <div className="flex items-center gap-4">
          <Show when="signed-out">
            <Link href="/sign-in" className="text-gray-400 hover:text-white text-sm font-medium transition">
              Sign In
            </Link>
            <Link href="/sign-up" className="bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition">
              Get Started
            </Link>
          </Show>
          <Show when="signed-in">
            <Link href="/dashboard" className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition">
              Dashboard
            </Link>
          </Show>
        </div>
      </nav>

      <main>

        {/* HERO */}
        <section className="pt-24 pb-12 px-16 text-center max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-gray-900 border border-gray-800 px-4 py-1.5 rounded-full mb-12">
            <span className="text-orange-500 text-xs">⚡</span>
            <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">AI-Powered Automation Platform</span>
          </div>
          <h1 className="text-white font-bold text-6xl leading-tight mb-6">
            Automate Everything.<br />Scale Solo.
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Deploy intelligent bots that handle your operations 24/7. No team needed. Just you and an army of automation.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-20">
            <Button onClick={() => router.push('/sign-up')} variant="primary" className="text-lg font-bold px-8 py-4">
              Start Free Trial
            </Button>
            <Button onClick={() => router.push('/pricing')} variant="secondary" className="text-lg font-bold px-8 py-4">
              View Pricing
            </Button>
          </div>

          {/* Live stats card */}
          <div className="bg-[#0f1117] border border-gray-800 rounded-3xl p-8 max-w-5xl mx-auto mb-32 shadow-2xl">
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
                  <p className="text-xs text-gray-400 uppercase">Success Rate</p>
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
                  <p className="text-xs text-gray-400 uppercase">Compute Credits</p>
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
                  <p className="text-xs text-gray-400 uppercase">Total Runs This Month</p>
                  <p className="text-3xl font-bold">8,500</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VALUE PROPS */}
        <section className="py-20 px-16 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tight">Predictable Performance</h3>
              <p className="text-gray-400 leading-relaxed">Deploy pre-trained agents designed for specific operational outcomes.</p>
            </Card>
            <Card>
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tight">Enterprise-Grade Control</h3>
              <p className="text-gray-400 leading-relaxed">Human-in-the-loop protocols ensure every AI action is monitored.</p>
            </Card>
            <Card>
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tight">Autonomous Reliability</h3>
              <p className="text-gray-400 leading-relaxed">Your digital workforce operates 24/7 within strict, cost-predictable usage caps.</p>
            </Card>
          </div>
        </section>

        {/* AUTOMATION IN ACTION */}
        <section className="w-full bg-[#050d18] flex flex-col items-center px-16 py-24 text-center">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h2 className="text-white font-bold text-4xl tracking-widest uppercase mb-4">Automation In Action</h2>
            <p className="text-gray-400 text-xl mb-16">Chain bots together to create powerful automated workflows</p>
            <div className="bg-[#0f1117] border border-gray-800 rounded-3xl p-10 text-left mb-8 shadow-inner">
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
                      <p className="text-[10px] uppercase text-gray-400 font-bold tracking-widest mb-1">Trigger</p>
                      <p className="text-lg font-bold">New lead scraped</p>
                      <p className="text-sm text-gray-400 mt-2">Bot detects new contact data</p>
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
                      <p className="text-[10px] uppercase text-gray-400 font-bold tracking-widest mb-1">Action</p>
                      <p className="text-lg font-bold">Add to Salesforce</p>
                      <p className="text-sm text-gray-400 mt-2">Automatically syncs to CRM</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center border-t border-gray-800 pt-6">
                <div className="flex gap-6 text-sm text-gray-400">
                  <span>234 runs</span>
                  <span>99.2% success rate</span>
                </div>
                <Link href="/sign-up" className="text-blue-500 font-bold text-sm hover:underline">
                  Create Similar Workflow
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#0f1117] border border-gray-800 rounded-2xl p-6 flex items-start gap-4">
                <div className="p-3 bg-gray-900 rounded-lg text-blue-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
                <div className="text-left">
                  <h5 className="font-bold">Email Follow-up Sequence</h5>
                  <p className="text-xs text-gray-400 mb-4">Contact imported → Send email series</p>
                  <div className="text-[10px] text-gray-400 uppercase">156 runs • <span className="text-emerald-500">Active</span></div>
                </div>
              </div>
              <div className="bg-[#0f1117] border border-gray-800 rounded-2xl p-6 flex items-start gap-4">
                <div className="p-3 bg-gray-900 rounded-lg text-gray-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
                <div className="text-left">
                  <h5 className="font-bold">Slack Notifications</h5>
                  <p className="text-xs text-gray-400 mb-4">Bot error detected → Send Slack message</p>
                  <div className="text-[10px] text-gray-400 uppercase">89 runs • <span className="text-red-500">Paused</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="py-20 text-center">
          <h2 className="text-7xl font-bold mb-4 tracking-tighter">Pricing for Autonomy</h2>
          <p className="text-gray-400 text-xl mb-12">Infrastructure-Safe Pricing</p>
          <div className="inline-flex items-center bg-gray-950 p-1.5 rounded-full border border-gray-900 mb-4">
            <button
              onClick={() => setBilling('monthly')}
              className={`px-8 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition ${billing === 'monthly' ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white' : 'text-gray-500 hover:text-white'
                }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling('yearly')}
              className={`px-8 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition ${billing === 'yearly' ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white' : 'text-gray-500 hover:text-white'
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

        {/* PRICING CARDS */}
        <section className="pb-32 px-16 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">

            {/* Starter */}
            <TiltCard badge="Best Start">
              <p className="text-[10px] font-bold text-purple-600 uppercase tracking-widest mb-4">1 Concurrent Thread</p>
              <h3 className="text-4xl font-black mb-8 uppercase">Starter</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-6xl font-black">{billing === 'monthly' ? '£29' : '£290'}</span>
                <span className="text-gray-400 font-bold text-lg">{billing === 'monthly' ? '/MONTH' : '/YEAR'}</span>
              </div>
              {billing === 'yearly' && <p className="text-green-400 text-xs font-bold mb-6">Save £58</p>}
              <ul className="space-y-6 mb-auto">
                {['20 daily runs', '1 concurrent thread', 'Human-reviewed execution'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-bold">
                    <span className="p-1 bg-purple-900/30 rounded text-purple-400">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" /></svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-12 text-center">
                <button onClick={() => router.push('/sign-up')} className="w-full py-4 bg-white hover:bg-gray-100 group-hover:bg-purple-600 group-hover:text-white text-black font-black text-sm uppercase tracking-widest rounded-full transition-all duration-300 mb-4">
                  Start Building Now
                </button>
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">7-Day Trial Available</p>
              </div>
            </TiltCard>

            {/* Pro */}
            <TiltCard badge="Popular">
              <p className="text-[10px] font-bold text-purple-600 uppercase tracking-widest mb-4">3 Concurrent Threads</p>
              <h3 className="text-4xl font-black mb-8 uppercase">Pro</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-6xl font-black">{billing === 'monthly' ? '£99' : '£990'}</span>
                <span className="text-gray-400 font-bold text-lg">{billing === 'monthly' ? '/MONTH' : '/YEAR'}</span>
              </div>
              {billing === 'yearly' && <p className="text-green-400 text-xs font-bold mb-6">Save £198</p>}
              <ul className="space-y-6 mb-auto">
                {['150 daily runs', '3 concurrent threads', 'Semi-autonomous operation'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-bold">
                    <span className="p-1 bg-purple-900/30 rounded text-purple-400">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" /></svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-12 text-center">
                <button onClick={() => router.push('/sign-up')} className="w-full py-4 bg-white hover:bg-gray-100 group-hover:bg-purple-600 group-hover:text-white text-black font-black text-sm uppercase tracking-widest rounded-full transition-all duration-300 mb-4">
                  Start Building Now
                </button>
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">7-Day Trial Available</p>
              </div>
            </TiltCard>

            {/* Pro Max */}
            <TiltCard badge="Best Value">
              <p className="text-[10px] font-bold text-purple-600 uppercase tracking-widest mb-4">10 Concurrent Threads</p>
              <h3 className="text-4xl font-black mb-8 uppercase">Pro Max</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-6xl font-black">{billing === 'monthly' ? '£249' : '£2,490'}</span>
                <span className="text-gray-400 font-bold text-lg">{billing === 'monthly' ? '/MONTH' : '/YEAR'}</span>
              </div>
              {billing === 'yearly' && <p className="text-green-400 text-xs font-bold mb-6">Save £498</p>}
              <ul className="space-y-6 mb-auto">
                {['600 daily runs', '10 concurrent threads', 'Full operational autonomy'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-bold">
                    <span className="p-1 bg-purple-900/30 rounded text-purple-400">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" /></svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-12 text-center">
                <button onClick={() => router.push('/sign-up')} className="w-full py-4 bg-white hover:bg-gray-100 group-hover:bg-purple-600 group-hover:text-white text-black font-black text-sm uppercase tracking-widest rounded-full transition-all duration-300 mb-4">
                  Start Building Now
                </button>
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">7-Day Trial Available</p>
              </div>
            </TiltCard>

          </div>
          <p className="text-center text-gray-400 text-sm mt-16">All plans include 7-day free trial. No credit card required.</p>
        </section>

        {/* SECURITY */}
        <section className="py-24 bg-[#050d18]">
          <div className="max-w-6xl mx-auto px-16 text-center">
            <h2 className="text-6xl font-extrabold mb-4 tracking-tight">Enterprise-Grade Security</h2>
            <p className="text-gray-400 text-xl mb-24">Built with security and reliability at the core</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {[
                { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', color: 'text-emerald-500', bg: 'bg-emerald-950/30', title: 'Two-Factor Authentication', sub: 'Enabled by Default', subColor: 'text-emerald-500', desc: 'Protect your bot workforce with industry-standard 2FA. Every login is secured, every action is verified.' },
                { icon: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9', color: 'text-blue-500', bg: 'bg-blue-950/30', title: 'Real-Time Monitoring', sub: '24/7 Oversight', subColor: 'text-gray-400', desc: 'Get instant alerts on bot failures, usage warnings, and weekly performance reports.' },
                { icon: 'M13 10V3L4 14h7v7l9-11h-7z', color: 'text-blue-400', bg: 'bg-blue-900/30', title: 'Infrastructure Monitoring', sub: 'Complete Visibility', subColor: 'text-gray-400', desc: 'Track CPU, memory, and network usage in real-time. Optimize performance with detailed logs.' },
                { icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', color: 'text-emerald-500', bg: 'bg-emerald-950/30', title: '99.1% Uptime Guarantee', sub: 'Production-Ready', subColor: 'text-emerald-500', desc: 'Mission-critical reliability backed by distributed infrastructure. Your bots run when you need them.' },
              ].map((item) => (
                <Card key={item.title} className="rounded-2xl p-10 flex flex-col gap-6">
                  <div className="flex items-center gap-6">
                    <div className={`w-16 h-16 ${item.bg} rounded-full flex items-center justify-center ${item.color}`}>
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path d={item.icon} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold">{item.title}</h4>
                      <p className={`${item.subColor} text-sm font-semibold uppercase tracking-wider`}>{item.sub}</p>
                    </div>
                  </div>
                  <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-gray-800 py-12 text-center text-gray-500 text-sm">
          <p>© 2025 SOLOBOTAGENCY. ONE BOT. INFINITE TASKS.</p>
        </footer>

      </main>
    </div>
  )
}