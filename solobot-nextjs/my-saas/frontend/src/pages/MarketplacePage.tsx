import React from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'

export default function MarketplacePage() {
  return (
    <DashboardLayout>

      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tight">Marketplace</h1>
          <p className="mt-3 text-slate-400 text-lg">Browse and deploy pre-built bot blueprints</p>
        </div>
        <button className="inline-flex items-center px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-semibold transition-all active:scale-95">
          Browse All
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        {[
          { label: 'Available Blueprints', value: '48' },
          { label: 'Categories', value: '12' },
          { label: 'Community Installs', value: '9,200+' },
        ].map(stat => (
          <div key={stat.label} className="bg-[#0b1018] border border-gray-800 rounded-2xl p-5">
            <p className="text-2xl font-black mb-1">{stat.value}</p>
            <p className="text-gray-500 text-xs uppercase tracking-widest">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Featured Blueprints */}
      <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Featured Blueprints</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        {[
          { name: 'Lead Scraper Pro', category: 'Sales', installs: '1,240', badge: 'Popular' },
          { name: 'Email Sequence Bot', category: 'Marketing', installs: '980', badge: 'New' },
          { name: 'CRM Sync Bot', category: 'Operations', installs: '760', badge: null },
          { name: 'Slack Alert Bot', category: 'Monitoring', installs: '540', badge: null },
          { name: 'Content Generator', category: 'Marketing', installs: '1,100', badge: 'Popular' },
          { name: 'Data Pipeline Bot', category: 'Data', installs: '430', badge: 'New' },
        ].map(blueprint => (
          <div key={blueprint.name} className="bg-[#0b1018] border border-gray-800 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-gray-500 uppercase tracking-widest">{blueprint.category}</span>
                {blueprint.badge && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    blueprint.badge === 'Popular'
                      ? 'bg-purple-900/40 text-purple-400'
                      : 'bg-blue-900/40 text-blue-400'
                  }`}>
                    {blueprint.badge}
                  </span>
                )}
              </div>
              <h3 className="font-bold text-sm mb-3">{blueprint.name}</h3>
              <p className="text-[11px] text-gray-500">{blueprint.installs} installs</p>
            </div>
            <button className="mt-5 w-full border border-blue-800 hover:border-blue-500 text-blue-400 hover:text-blue-300 text-xs py-2 rounded-lg transition">
              Deploy Blueprint
            </button>
          </div>
        ))}
      </div>

    </DashboardLayout>
  )
}