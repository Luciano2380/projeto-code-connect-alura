import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { LoginPage } from './components/pages/LoginPage'
import { SignupPage } from './components/pages/SignupPage'
import { HomePage } from './components/pages/HomePage'
import { ProtectedRoute } from './routes'
import { hasToken } from './services/tokenStorage'
import './index.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cadastro" element={<SignupPage />} />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to={hasToken() ? '/home' : '/login'} replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
