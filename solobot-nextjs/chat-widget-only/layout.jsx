import { Inter } from 'next/font/google'
import './globals.css'
import ChatWidget from '@/components/ChatWidget'

const inter = Inter({ subsets: ['latin'], weight: ['400','500','600','700','800'] })

export const metadata = {
  title: 'Solobot Agency',
  description: 'Automate Everything. Scale Solo.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
        {/* Chat support widget — renders on every page */}
        <ChatWidget />
      </body>
    </html>
  )
}
