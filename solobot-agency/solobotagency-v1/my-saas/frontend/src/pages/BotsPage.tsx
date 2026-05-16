import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'

const bots = [
  { name: 'LEAD SCRAPER BOT', status: 'Active', runs: '1,247', rate: '99.2%', last: '2 mins ago', active: true },
  { name: 'EMAIL OUTREACH BOT', status: 'Active', runs: '892', rate: '98.5%', last: '5 mins ago', active: true },
  { name: 'CONTENT GENERATOR BOT', status: 'Active', runs: '634', rate: '97.8%', last: '10 mins ago', active: true },
  { name: 'DATA SYNC BOT', status: 'Idle', runs: '445', rate: '96.4%', last: '2 hours ago', active: false },
  { name: 'SUPPORT RESPONSE BOT', status: 'Active', runs: '2,134', rate: '99.7%', last: '1 min ago', active: true },
  { name: 'ANALYTICS REPORTER BOT', status: 'Active', runs: '567', rate: '98.1%', last: '15 mins ago', active: true },
]

const botTypes = [
  'Lead Scraper Bot',
  'Email Outreach Bot',
  'Content Generator Bot',
  'Data Sync Bot',
  'Support Response Bot',
  'Analytics Reporter Bot',
]

export default function BotsPage() {
  const navigate = useNavigate()
  const [showModal, setShowModal] = useState(false)
  const [botName, setBotName] = useState('')
  const [botType, setBotType] = useState(botTypes[0])

  const handleCreate = () => {
    setShowModal(false)
    setBotName('')
    setBotType(botTypes[0])
  }

  return (
    <DashboardLayout>

      <div className="flex justify-between mb-8">
        <h1 className="text-2xl font-bold">My Bots</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-purple-600 px-4 py-2 rounded-full text-sm font-bold hover:bg-purple-700"
        >
          + Create Bot
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {bots.map(bot => (
          <div key={bot.name} className="bg-[#0b1018] border border-gray-800 rounded-2xl p-5">

            <h3 className="text-sm font-bold mb-3">{bot.name}</h3>

            <div className="flex items-center gap-2 mb-3">
              <span className={`w-2 h-2 rounded-full ${bot.active ? 'bg-emerald-500' : 'bg-yellow-500'}`} />
              <span className={`text-xs ${bot.active ? 'text-emerald-400' : 'text-yellow-400'}`}>
                {bot.status}
              </span>
            </div>

            <div className="border-t border-gray-700/50 my-4"></div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-[10px] text-gray-500 mb-1">RUNS</p>
                <p className="font-bold">{bot.runs}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500 mb-1">RATE</p>
                <p className="font-bold text-emerald-400">{bot.rate}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500 mb-1">LAST</p>
                <p className="font-bold">{bot.last}</p>
              </div>
            </div>

            <div className="border-t border-gray-700/50 my-4"></div>

            <button
              onClick={() => navigate('/dashboard/bots/detail')}
              className="w-full border border-blue-800 text-blue-400 py-2 rounded-lg text-xs hover:border-blue-500"
            >
              Configure & View Logs
            </button>

          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
          <div className="bg-[#0d1117] border border-gray-800 p-6 rounded-xl w-full max-w-md">

            <h2 className="text-lg font-bold mb-6">Create Bot</h2>

            <input
              value={botName}
              onChange={(e) => setBotName(e.target.value)}
              placeholder="Bot name..."
              className="w-full mb-4 bg-[#161b22] p-3 rounded-lg border border-gray-700 text-white"
            />

            <select
              value={botType}
              onChange={(e) => setBotType(e.target.value)}
              className="w-full mb-6 bg-[#161b22] p-3 rounded-lg border border-gray-700 text-white"
            >
              {botTypes.map(type => (
                <option key={type}>{type}</option>
              ))}
            </select>

            <div className="flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 text-gray-400">
                Cancel
              </button>
              <button onClick={handleCreate} className="flex-1 bg-purple-600 py-2 rounded-lg text-white">
                Create
              </button>
            </div>

          </div>
        </div>
      )}

    </DashboardLayout>
  )
}