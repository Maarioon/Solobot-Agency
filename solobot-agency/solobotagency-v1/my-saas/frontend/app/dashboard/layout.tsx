'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  
  const navItems = [
    { label: 'Overview', href: '/dashboard' },
    { label: 'Bots', href: '/dashboard/bots' },
  ]
  
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-900 border-r border-gray-800 p-6 flex flex-col">
        <h2 className="text-lg font-bold mb-8">Dashboard</h2>
        <nav className="flex flex-col gap-2">
          {navItems.map(item => (
            <Link 
              key={item.href} 
              href={item.href}
              className={`p-2 rounded ${pathname === item.href ? 'bg-purple-900/50 text-purple-300' : 'text-gray-400 hover:text-white'}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  )
}
