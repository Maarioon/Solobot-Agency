"use client";

import Link from "next/link";
import { useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useState } from "react";

const navGroups = [
  {
    label: "COMMAND",
    items: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "My Bots", href: "/dashboard/bots" },
      { label: "Automation", href: "/dashboard/automation" },
    ],
  },
  {
    label: "EXPLORE",
    items: [
      { label: "Marketplace", href: "/dashboard/marketplace" },
      { label: "Analytics Hub", href: "/dashboard/analytics" },
    ],
  },
  {
    label: "SYSTEM",
    items: [
      { label: "Usage", href: "/dashboard/usage" },
      { label: "Billing", href: "/dashboard/billing" },
      { label: "Settings", href: "/dashboard/settings" },
    ],
  },
];

export default function Sidebar() {
  const { signOut } = useClerk();
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <aside className="w-52 bg-[#0b1018] border-r border-gray-800 fixed h-screen flex flex-col">

        {/* LOGO */}
        <div className="flex flex-col items-center pt-5 pb-4 border-b border-gray-800">
          <img
            src="/images/3414f02e-7cd0-4f26-8bfc-8ba90db0a606.png"
            alt="SoloBot Logo"
            className="w-10 h-10 rounded-lg mb-2"
          />
          <span className="text-sm font-black text-white">
            SOLO<span className="text-emerald-400">BOT</span>
          </span>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
          {navGroups.map((group) => (
            <div key={group.label}>
              <p className="text-[9px] text-gray-600 uppercase mb-2 tracking-wider">
                {group.label}
              </p>
              {group.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-3 py-2 rounded-lg text-xs text-gray-400 hover:bg-indigo-600/20 hover:text-indigo-400 transition"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        {/* SIGN OUT */}
        <div className="border-t border-gray-800 p-3">
          <button
            onClick={() => setShowModal(true)}
            className="w-full text-left px-3 py-2 text-xs text-gray-400 hover:bg-indigo-600/20 hover:text-indigo-400 rounded-lg transition"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm mx-4 p-8 text-center">
            <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <svg className="w-7 h-7 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-2">Pause your workforce?</h2>
            <p className="text-sm text-gray-500 mb-8">
              Active bots will continue running in the background.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => signOut(() => router.push("/"))}
                className="flex-1 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition"
              >
                Confirm Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
