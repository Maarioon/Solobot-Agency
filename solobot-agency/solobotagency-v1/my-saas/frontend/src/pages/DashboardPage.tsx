import React from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'

const Sparkline = ({ color = '#4ade80' }) => (
  <svg viewBox="0 0 120 40" className="w-full h-10" preserveAspectRatio="none">
    <polyline
      fill="none"
      stroke={color}
      strokeWidth="2"
      points="0,32 15,26 25,30 40,18 55,22 70,14 85,18 100,10 120,8"
    />
  </svg>
)

const bots = [
  { name: 'Lead Scraper Bot', status: 'Active', color: 'text-emerald-400', dot: 'bg-emerald-500', lineColor: '#4ade80' },
  { name: 'Email Outreach Bot', status: 'Active', color: 'text-emerald-400', dot: 'bg-emerald-500', lineColor: '#4ade80' },
  { name: 'Content Generator Bot', status: 'Active', color: 'text-emerald-400', dot: 'bg-emerald-500', lineColor: '#4ade80' },
  { name: 'Data Sync Bot', status: 'Idle', color: 'text-yellow-400', dot: 'bg-yellow-500', lineColor: '#f87171' },
  { name: 'Support Response Bot', status: 'Active', color: 'text-emerald-400', dot: 'bg-emerald-500', lineColor: '#4ade80' },
  { name: 'Analytics Reporter Bot', status: 'Active', color: 'text-emerald-400', dot: 'bg-emerald-500', lineColor: '#4ade80' },
]

export default function DashboardPage() {
  const navigate = useNavigate()

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-8">Command Center</h1>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Active Threads', value: '4/10' },
          { label: 'Daily Runs', value: '152/600' },
          { label: 'Success Rate', value: '99.1%' },
          { label: 'Compute Credits', value: '8,432' },
        ].map(stat => (
          <div key={stat.label} className="bg-[#0b1018] border border-gray-800 rounded-2xl p-5">
            <p className="text-2xl font-black mb-1">{stat.value}</p>
            <p className="text-gray-500 text-xs uppercase tracking-widest">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* BOT SNAPSHOTS */}
      <h2 className="text-sm font-bold uppercase tracking-widest mb-4">
        Bot Health Snapshots
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {bots.map(bot => (
          <div key={bot.name} className="bg-[#0b1018] border border-gray-800 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-sm">{bot.name}</h3>
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${bot.dot}`} />
                <span className={`text-xs font-semibold ${bot.color}`}>
                  {bot.status}
                </span>
              </div>
            </div>
            <div className="mb-4">
              <Sparkline color={bot.lineColor} />
            </div>
            <button
              onClick={() => navigate('/dashboard/bots')}
              className="w-full border border-blue-800 hover:border-blue-500 text-blue-400 hover:text-blue-300 text-xs py-2 rounded-lg transition"
            >
              View Logs
            </button>
          </div>
        ))}
      </div>
    </DashboardLayout>
  )
}