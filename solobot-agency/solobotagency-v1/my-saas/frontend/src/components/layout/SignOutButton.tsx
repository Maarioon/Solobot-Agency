import React from 'react'
import { useAuth } from '../../lib/auth'

export function SignOutButton() {
  const { logout } = useAuth()
  return (
    <button
      onClick={() => { logout(); window.location.href = '/' }}
      style={{ fontSize: 14, padding: '6px 12px', borderRadius: 8, border: '1px solid #ddd', cursor: 'pointer', background: 'transparent', color: 'white' }}
    >
      Sign out
    </button>
  )
}
