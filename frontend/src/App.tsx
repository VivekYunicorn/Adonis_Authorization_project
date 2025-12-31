// src/App.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import CreatePost from './components/CreatePost';
import ViewPosts from './components/ViewPosts';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<Login />} />
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/my-posts" element={<ViewPosts />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App