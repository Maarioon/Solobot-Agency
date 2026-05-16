import React from 'react'
import { UserButton } from '@clerk/nextjs'
import { Bell } from 'lucide-react'

export default function Topbar() {
  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center justify-between gap-x-4 border-b border-gray-800 bg-black px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      <div className="flex flex-1 text-sm font-semibold leading-6 text-white items-center">
        {/* Placeholder for Breadcrumbs or Page Context Title */}
      </div>
      <div className="flex items-center gap-x-4 lg:gap-x-6 text-gray-300">
        <button type="button" className="-m-2.5 p-2.5 hover:text-white hover:bg-gray-900 rounded-full transition-colors relative">
          <span className="sr-only">View notifications</span>
          <Bell className="h-5 w-5" aria-hidden="true" />
          <span className="absolute top-2 right-2.5 block h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_6px_#10b981]"></span>
        </button>

        <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-800" aria-hidden="true" />
        
        {/* Clerk User Button */}
        <div className="flex items-center p-1 rounded-full bg-gray-900/50 border border-gray-800 outline outline-1 outline-transparent hover:outline-gray-700 transition-all">
          <UserButton afterSignOutUrl="/" appearance={{ elements: { userButtonAvatarBox: "h-8 w-8" } }} />
        </div>
      </div>
    </header>
  )
}
