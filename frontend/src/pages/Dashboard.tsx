// src/pages/Dashboard.tsx
import { useEffect, useState } from 'react'
import api from '../services/api'
import { useNavigate, Link } from 'react-router-dom'

interface User {
  id: number
  fullName: string
  email: string
  isAdmin?: boolean | number | null  
}

interface AdminUser extends User {
  id: number
  fullName: string
  email: string
  isAdmin?: boolean | number | null
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [allUsers, setAllUsers] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingUsers, setLoadingUsers] = useState(false) 
  const [showUsers, setShowUsers] = useState(false)       
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')

    if (!token) {
      navigate('/login')
      return
    }

    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser)
        setUser(parsed)
        setLoading(false)
        return
      } catch (e) {
        localStorage.removeItem('user')
      }
    }

    api.get('/me')
      .then(res => {
        const fetchedUser = res.data.user
        setUser(fetchedUser)
        localStorage.setItem('user', JSON.stringify(fetchedUser));
      })
      .catch(() => {
        localStorage.clear()
        navigate('/login')
      })
      .finally(() => setLoading(false))
  }, [navigate])

  const fetchAllUsers = async () => {
    if (showUsers && allUsers.length > 0) {
      setShowUsers(false)
      return
    }

    setLoadingUsers(true)
    try {
      const res = await api.get('/admin/users')
      setAllUsers(res.data.data)   
      setShowUsers(true)
    } catch (err: any) {
      console.error("Failed to fetch users:", err)
      alert(err.response?.data?.message || "Only admins can view all users!")
    } finally {
      setLoadingUsers(false)
    }
  }

  const handleLogout = async () => {
    try {
      await api.post('/logout')
    } catch (err) { }
    localStorage.clear()
    navigate('/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Loading...</p>
      </div>
    )
  }

  if (!user) return null

  const isAdmin = (user.isAdmin == 1 || user.isAdmin === true)

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-lg p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">
            Welcome back, {user.fullName}! 
            {isAdmin && <span className="ml-3 text-sm bg-purple-600 text-white px-3 py-1 rounded-full">Admin</span>}
          </h1>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>

        {/* User Info */}
        <div className="bg-gray-50 p-6 rounded-lg mb-8">
          <p className="text-lg text-gray-700">Email: <span className="font-medium">{user.email}</span></p>
          <p className="mt-6 text-xl text-green-600 font-semibold">
            You are successfully logged in! 🎉
          </p>
        </div>

        {/* Post Actions - Visible to All Users */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Posts</h2>
          <div className="flex gap-6 flex-wrap">
            <Link
              to="/create-post"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition shadow-md flex items-center gap-3"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Create New Post
            </Link>

            <Link
              to="/my-posts"
              className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition shadow-md flex items-center gap-3"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              View My Posts
            </Link>
          </div>
        </div>

        {/* Admin Only Section */}
        {isAdmin && (
          <>
            <div className="border-t-2 border-gray-200 pt-8 mb-8">
              <h2 className="text-2xl font-bold text-purple-800 mb-6">Admin Panel</h2>
              <button
                onClick={fetchAllUsers}
                disabled={loadingUsers}
                className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition disabled:opacity-50"
              >
                {loadingUsers ? 'Loading Users...' : showUsers ? 'Hide All Users' : 'View All Users'}
              </button>
            </div>

            {/* Users Table */}
            {showUsers && allUsers.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <h2 className="text-2xl font-bold bg-purple-100 p-4 text-purple-800">
                  All Registered Users ({allUsers.length})
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="px-6 py-3 text-sm font-semibold text-gray-700">ID</th>
                        <th className="px-6 py-3 text-sm font-semibold text-gray-700">Full Name</th>
                        <th className="px-6 py-3 text-sm font-semibold text-gray-700">Email</th>
                        <th className="px-6 py-3 text-sm font-semibold text-gray-700">Role</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allUsers.map((u) => (
                        <tr key={u.id} className="border-b hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm">{u.id}</td>
                          <td className="px-6 py-4">{u.fullName}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{u.email}</td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${u.isAdmin ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-600'}`}>
                              {u.isAdmin ? 'Admin' : 'User'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {showUsers && allUsers.length === 0 && (
              <p className="text-gray-600">No users found.</p>
            )}
          </>
        )}
      </div>
    </div>
  )
}