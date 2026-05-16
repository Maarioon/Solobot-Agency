import { useState } from 'react'
import HomePage from '../solobotagency-react/src/pages/HomePage.jsx'
import PricingPage from '../solobotagency-react/src/pages/PricingPage.jsx'
import DashboardPage from '../solobotagency-react/src/pages/DashboardPage.jsx'
import SignupPage from '../solobotagency-react/src/pages/SignupPage.jsx'

// Simple state-driven router — maps a page key to its component
const PAGES = {
  home: HomePage,
  pricing: PricingPage,
  dashboard: DashboardPage,
  signup: SignupPage,
}

export default function App() {
  const [page, setPage] = useState('home')

  const Page = PAGES[page] ?? HomePage

  return <Page navigate={setPage} />
}
