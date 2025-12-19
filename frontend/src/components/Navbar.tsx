import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()

  const onLogout = () => {
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link to="/" className="font-semibold tracking-tight text-lg md:text-xl">Health Tracker</Link>
          <img src="/vite.svg" alt="logo" className="h-5 w-5" />
        </div>
        <nav className="flex items-center gap-4 text-sm">
          {location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/history') || location.pathname.startsWith('/diet') || location.pathname.startsWith('/onboarding') ? (
            <>
              <Link to="/dashboard" className="text-gray-700 hover:text-black">Dashboard</Link>
              <Link to="/history" className="text-gray-700 hover:text-black">History</Link>
              <Link to="/diet" className="text-gray-700 hover:text-black">Diet</Link>
              <button onClick={onLogout} className="text-red-600 hover:text-red-700 font-medium">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-700 hover:text-black">Login</Link>
              <Link to="/register" className="inline-flex items-center rounded bg-blue-600 text-white px-3 py-1.5 hover:bg-blue-700">Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

