import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider, useAuth } from './components/AuthContext'
import { Header } from './components/Header'
import { ScrollToTop } from './components/ScrollToTop'
import { BusinessSelectDialog } from './components/BusinessSelectDialog'
import { ToastContainer } from './components/Toast'
import { MobileTabBar } from './components/MobileTabBar'
import { HomePage } from './pages/HomePage'
import { GuidesPage } from './pages/GuidesPage'
import { GuideDetailPage } from './pages/GuideDetailPage'
import { QAPage } from './pages/QAPage'
import { ProfilePage } from './pages/ProfilePage'
import { SettingsPage } from './pages/SettingsPage'
import { LoginPage } from './pages/LoginPage'
import { SignupPage } from './pages/SignupPage'
import { AdminPage } from './pages/AdminPage'
import { GuideEditPage } from './pages/GuideEditPage'

function AppContent() {
  const { user, loading } = useAuth()
  const showOnboarding = !loading && user && !user.hasSeenOnboarding && user.role !== 'admin'

  return (
    <div className="app-wrapper">
      <Header />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/guide/:guideId" element={<GuideDetailPage />} />
          <Route path="/qa" element={<QAPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin/guide/:guideId" element={<GuideEditPage />} />
        </Routes>
      </div>
      <MobileTabBar />
      {showOnboarding && <BusinessSelectDialog onComplete={() => {}} />}
      <ToastContainer />
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">BizGuides</div>
            <p>Empowering Nigerian entrepreneurs with step-by-step business guides. Start small, win big.</p>
          </div>
          <div className="footer-col">
            <h4>Pages</h4>
            <a href="/">Home</a>
            <a href="/guides">Guides</a>
            <a href="/qa">Q&A</a>
            <a href="/profile">Profile</a>
          </div>
          <div className="footer-col">
            <h4>Contact Us</h4>
            <a href="https://wa.me/2347068386140" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href="tel:+2347068386140">Phone</a>
            <a href="mailto:hello@bizguides.ng">Email</a>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} BizGuides. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToTop />
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  )
}
