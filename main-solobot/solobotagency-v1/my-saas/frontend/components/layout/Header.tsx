import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface HeaderProps {
  navigate?: (page: string) => void
}

export default function Header({ navigate }: HeaderProps) {
  return (
    <header className="w-full px-10 py-5 flex items-center justify-between bg-[#050d18] border-b border-[#0f1720]">
      <div className="flex items-center gap-4">
        <div className="bg-black p-3 rounded-lg flex items-center justify-center">
          <Image
            src="/images/3414f02e-7cd0-4f26-8bfc-8ba90db0a606.png"
            alt="Solobotagency Logo"
            width={48}
            height={48}
            className="object-contain"
          />
        </div>
        <span className="text-white text-lg font-semibold tracking-wide">SOLOBOTAGENCY</span>
      </div>
      <nav className="flex items-center gap-10">
        <Link href="/dashboard" className="text-sm text-gray-300 hover:text-white transition">
          Dashboard
        </Link>
        <button
          onClick={() => navigate?.('signup')}
          className="px-6 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-purple-500 to-indigo-500 hover:opacity-90 transition"
        >
          GET STARTED
        </button>
      </nav>
    </header>
  )
}