import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/lib/auth'

interface LogoutModalProps {
  onCancel: () => void
}

export function LogoutModal({ onCancel }: LogoutModalProps) {
  const navigate = useNavigate()
  const { logout } = useAuth()

  const handleConfirm = async () => {
    await logout()
    navigate('/')
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-[#0f1521] border border-gray-800 rounded-2xl p-8 w-full max-w-sm text-center shadow-2xl">

        {/* Icon */}
        <div className="w-14 h-14 bg-red-900/40 rounded-full flex items-center justify-center mx-auto mb-5">
          <svg className="w-7 h-7 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>

        <h3 className="text-lg font-bold text-white mb-2">Pause your workforce?</h3>
        <p className="text-sm text-gray-400 mb-8">Active bots will continue running in the background.</p>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 border border-gray-700 hover:border-gray-500 text-white text-sm font-semibold py-3 rounded-xl transition"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm font-bold py-3 rounded-xl transition"
          >
            Confirm Logout
          </button>
        </div>

      </div>
    </div>
  )
}