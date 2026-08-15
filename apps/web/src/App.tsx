import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { LoginPage } from './components/pages/LoginPage'
import { SignupPage } from './components/pages/SignupPage'
import { HomePage } from './components/pages/HomePage'
import { FeedPage } from './components/pages/FeedPage'
import { PostDetailsPage } from './components/pages/PostDetailsPage'
import { CreatePostPage } from './components/pages/CreatePostPage'
import { ProtectedRoute } from './routes'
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
        <Route path="/posts" element={<FeedPage />} />
        <Route path="/posts/:id" element={<PostDetailsPage />} />
        <Route
          path="/posts/novo"
          element={
            <ProtectedRoute>
              <CreatePostPage />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/posts" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
