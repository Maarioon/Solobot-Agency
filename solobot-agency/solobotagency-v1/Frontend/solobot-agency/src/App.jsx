import React from 'react'
import { useState } from 'react'
import HomePage from './pages/HomePage.jsx'
import PricingPage from './pages/PricingPage.jsx'
import Dashboard from './pages/DashboardPage.jsx'
import SignupPage from './pages/SignupPage.jsx'

const PAGES = {
  home: HomePage,
  pricing: PricingPage,
  dashboard: Dashboard,
  signup: SignupPage,
}

export default function App() {
  const [page, setPage] = useState('home')

  const Page = PAGES[page] ?? PricingPage
  return <Page navigate={setPage} />
}