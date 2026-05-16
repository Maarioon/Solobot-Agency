'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  LineChart, 
  Zap, 
  Bot, 
  Store, 
  CreditCard, 
  Settings, 
  Activity 
} from 'lucide-react'
import { clsx } from 'clsx'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Analytics', href: '/dashboard/analytics', icon: LineChart },
  { name: 'Automation', href: '/dashboard/automation', icon: Zap },
  { name: 'My Bots', href: '/dashboard/my-bots', icon: Bot },
  { name: 'Marketplace', href: '/dashboard/marketplace', icon: Store },
  { name: 'Usage', href: '/dashboard/usage', icon: Activity },
  { name: 'Billing', href: '/dashboard/billing', icon: CreditCard },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex bg-black w-64 flex-col border-r border-gray-800 h-full text-gray-300">
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-gray-800 bg-gray-950">
        <span className="text-xl font-extrabold tracking-tight text-white flex items-center gap-2">
          <Zap className="h-6 w-6 text-emerald-500" />
          SOLOBOT
        </span>
      </div>
      <div className="flex flex-1 flex-col overflow-y-auto pt-6 px-4 pb-4">
        <nav className="flex-1 space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== '/dashboard')
            return (
              <Link
                key={item.name}
                href={item.href}
                className={clsx(
                  isActive
                    ? 'bg-gray-900 border border-gray-800 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-900',
                  'group flex gap-x-3 rounded-lg p-3 text-sm font-semibold leading-6 transition-all'
                )}
              >
                <item.icon
                  className={clsx(
                    isActive ? 'text-emerald-500' : 'text-gray-500 group-hover:text-emerald-400',
                    'h-5 w-5 shrink-0 transition-colors'
                  )}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            )
          })}
        </nav>
      </div>
      <div className="mt-auto px-4 pb-6 w-full text-center group cursor-pointer border-t border-gray-800 pt-6">
        <div className="bg-gray-900 rounded-lg p-4 border border-gray-800 group-hover:border-purple-500/50 transition-colors">
          <p className="text-xs font-bold uppercase text-gray-400 mb-1">Compute Credits</p>
          <p className="text-2xl font-black text-white">8,432</p>
          <div className="w-full bg-black h-1 mt-3 rounded-full overflow-hidden">
             <div className="bg-emerald-500 h-full w-[80%] rounded-full shadow-[0_0_8px_#10b981]"></div>
          </div>
        </div>
      </div>
    </div>
  )
}
