import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './lib/auth'
import ProtectedRoute from './components/ProtectedRoute'

// Pages
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import DashboardPage from './pages/DashboardPage'
import BillingPage from './pages/BillingPage'
import BotsPage from './pages/BotsPage'
import BotDetailPage from './pages/BotDetailPage'
import SettingsPage from './pages/SettingsPage'
import PublicPage from './pages/PublicPage'
import AutomationPage from './pages/AutomationPage'
import MarketplacePage from './pages/MarketplacePage'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<PublicPage />} />
          <Route path="/auth/login" element={<LoginPage />} />
          <Route path="/auth/signup" element={<SignupPage />} />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/dashboard/billing" element={<BillingPage />} />
            <Route path="/dashboard/bots" element={<BotsPage />} />
            <Route path="/dashboard/bots/:botId" element={<BotDetailPage />} />
            <Route path="/dashboard/settings" element={<SettingsPage />} />
            <Route path="/dashboard/automation" element={<AutomationPage />} />
            <Route path="/dashboard/marketplace" element={<MarketplacePage />} />
          </Route>

          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App