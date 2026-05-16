'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Show } from '@clerk/nextjs'
import TiltCard from '@/components/ui/TiltCard'

const plans = [
  {
    threads: '1 Concurrent Thread',
    name: 'STARTER',
    monthly: '£29',
    yearly: '£290',
    save: 'Save £58',
    features: [
      { label: '20 daily runs', sub: 'INFRASTRUCTURE CAP' },
      { label: '1 concurrent thread', sub: 'PROCESSING LIMIT' },
      { label: 'human-reviewed execution', sub: 'CONTROL LEVEL' },
    ],
    buttonStyle: 'bg-white hover:bg-gray-100 text-black',
    badge: 'Best Start',
  },
  {
    threads: '3 Concurrent Threads',
    name: 'PRO',
    monthly: '£99',
    yearly: '£990',
    save: 'Save £198',
    features: [
      { label: '150 daily runs', sub: 'INFRASTRUCTURE CAP' },
      { label: '3 concurrent threads', sub: 'PROCESSING LIMIT' },
      { label: 'semi-autonomous operation', sub: 'CONTROL LEVEL' },
    ],
    buttonStyle: 'bg-white hover:bg-gray-100 text-black',
    badge: 'Popular',
  },
  {
    threads: '10 Concurrent Threads',
    name: 'PRO MAX',
    monthly: '£249',
    yearly: '£2,490',
    save: 'Save £498',
    features: [
      { label: '600 daily runs', sub: 'INFRASTRUCTURE CAP' },
      { label: '10 concurrent threads', sub: 'PROCESSING LIMIT' },
      { label: 'full operational autonomy', sub: 'CONTROL LEVEL' },
    ],
    buttonStyle: 'bg-white hover:bg-gray-100 text-black',
    badge: 'Best Value',
  },
]

export default function PricingPage() {
  const router = useRouter()
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly')

  return (
    <div className="bg-[#050d18] text-white min-h-screen">

      {/* NAV */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-800 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/3414f02e-7cd0-4f26-8bfc-8ba90db0a606.png"
            alt="Logo"
            width={36}
            height={36}
            className="rounded-lg"
          />
          <span className="font-bold text-lg">SoloBotAgency</span>
        </Link>
        <div className="flex items-center gap-4">
          <Show when="signed-out">
            <Link href="/sign-in" className="text-gray-400 hover:text-white text-sm font-medium transition">
              Sign In
            </Link>
            <Link href="/sign-up" className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition">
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

      <main className="py-20 px-4">

        {/* HEADER */}
        <div className="text-center mb-12">
          <h1 className="text-7xl font-bold mb-4 tracking-tighter">Pricing for Autonomy</h1>
          <p className="text-gray-400 text-xl">Infrastructure-Safe Pricing</p>
        </div>

        {/* BILLING TOGGLE */}
        <div className="flex flex-col items-center mb-16">
          <div className="inline-flex items-center bg-gray-950 p-1.5 rounded-full border border-gray-900 mb-4">
            <button
              onClick={() => setBilling('monthly')}
              className={`px-8 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition ${billing === 'monthly' ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-white'
                }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling('yearly')}
              className={`px-8 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition ${billing === 'yearly' ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-white'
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
            <p className="text-gray-400 text-sm">Save up to £498 compared to monthly billing</p>
          )}
        </div>

        {/* PRICING CARDS */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {plans.map((plan) => (
              <TiltCard key={plan.name} badge={plan.badge}>
                <p className="text-[10px] font-bold text-purple-500 uppercase tracking-widest mb-3">
                  {plan.threads}
                </p>
                <h3 className="text-4xl font-black uppercase mb-6">{plan.name}</h3>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-6xl font-black">
                    {billing === 'monthly' ? plan.monthly : plan.yearly}
                  </span>
                  <span className="text-gray-400 font-bold text-base">
                    {billing === 'monthly' ? '/MONTH' : '/YEAR'}
                  </span>
                </div>
                <p className="text-green-400 text-sm font-bold mb-8">{plan.save}</p>
                <ul className="space-y-5 mb-auto">
                  {plan.features.map((f) => (
                    <li key={f.label} className="flex items-start gap-3">
                      <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-purple-900/40 flex items-center justify-center text-purple-400">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                        </svg>
                      </span>
                      <div>
                        <p className="text-sm font-medium text-white">{f.label}</p>
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{f.sub}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-10 text-center">
                  <button
                    onClick={() => router.push('/sign-up')}
                    className={`w-full py-5 ${plan.buttonStyle} group-hover:bg-purple-600 group-hover:text-white font-black text-sm uppercase tracking-widest rounded-full transition-all duration-300 mb-3`}
                  >
                    START BUILDING NOW
                  </button>
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">7-Day Trial Available</p>
                </div>
              </TiltCard>
            ))}
          </div>
          <p className="text-center text-gray-500 text-sm mt-12">All plans include 7-day free trial. No credit card required.</p>
        </div>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-gray-800 py-12 text-center text-gray-500 text-sm mt-20">
        <p>© 2025 SOLOBOTAGENCY. ONE BOT. INFINITE TASKS.</p>
      </footer>

    </div>
  )
}