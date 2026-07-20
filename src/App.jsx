import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getToken, refreshAccessToken } from './services/auth'
import Layout from './components/Layout'
import Login from './components/Auth'
import FileUpload from './components/FileUpload'
import AnalysisDashboard from './components/AnalysisDashboard'
import ScriptGenerator from './components/ScriptGenerator'
import AdminDashboard from './components/StatsDashboard'  // o el que uses
import DocumentList from './components/DocumentList'
import Profile from './components/Profile'
import ChecklistManager from './components/ChecklistManager'
import RepoScanner from './components/RepoScanner'
import CompareView from './components/CompareView'
import LandingPage from './components/LandingPage'
import ProtectedApp from './components/ProtectedApp'

function App() {
  const [token, setToken] = useState(getToken())

  useEffect(() => {
    // Refrescar el token automáticamente cada 25 minutos
    const interval = setInterval(() => {
      if (getToken()) {
        refreshAccessToken().then(newToken => {
          if (newToken) setToken(newToken)
        })
      }
    }, 25 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login onLogin={() => setToken(getToken())} />} />
        <Route path="/app" element={<ProtectedApp token={token} />}>
          <Route index element={<FileUpload />} />
          <Route path="documents" element={<DocumentList />} />
          <Route path="analyze/:docId" element={<AnalysisDashboard />} />
          <Route path="scripts" element={<ScriptGenerator />} />
          <Route path="checklists" element={<ChecklistManager />} />
          <Route path="scanner" element={<RepoScanner />} />
          <Route path="compare" element={<CompareView />} />
          <Route path="profile" element={<Profile />} />
          <Route path="admin" element={<AdminDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App