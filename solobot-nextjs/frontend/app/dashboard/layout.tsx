import React from 'react'
import Sidebar from '@/components/ui/Sidebar'
import Topbar from '@/components/ui/Topbar'

export const metadata = {
  title: 'SoloBot Agency Dashboard',
  description: 'Manage and automate your operation.',
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-black antialiased text-gray-300 selection:bg-purple-900 selection:text-white">
      {/* Sidebar - Desktop Layout */}
      <Sidebar />
      
      {/* Main Container */}
      <div className="flex flex-1 flex-col overflow-hidden relative">
        <Topbar />
        <main className="flex-1 overflow-y-auto bg-[#0a0a0a]">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
