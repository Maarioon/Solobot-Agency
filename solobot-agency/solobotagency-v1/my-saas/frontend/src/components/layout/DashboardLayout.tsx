import React from 'react'
import Sidebar from '@/components/layout/Sidebar'
import { useAuth } from '@/lib/auth'

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()

  return (
    <div className="flex min-h-screen bg-[#050d18] text-white">
      <Sidebar />
      <main className="flex-1 ml-52 p-8">
        <div className="flex justify-end items-center mb-6">
          <p className="text-xs text-gray-500">
            Logged in as <span className="text-gray-300 font-medium">{user?.name ?? user?.email ?? 'Demo User'}</span>
          </p>
        </div>
        {children}
      </main>
    </div>
  )
}