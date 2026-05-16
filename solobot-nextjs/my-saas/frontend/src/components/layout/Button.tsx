import React from 'react'

type ButtonProps = {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'white'
  className?: string
}

export default function Button({
  onClick,
  children,
  variant = 'primary',
  className = '',
}: ButtonProps) {
  const variants = {
    primary: 'gradient-button text-white',
    secondary: 'bg-gray-900 border border-gray-800 hover:bg-gray-800',
    white: 'bg-white text-black hover:bg-gray-200',
  }

  return (
    <button
      onClick={onClick}
      className={`px-10 py-4 rounded-full font-bold transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}