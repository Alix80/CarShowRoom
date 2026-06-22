import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => { logout(); navigate('/') }

  const isActive = (path) =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(path)

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
      scrolled ? 'bg-white shadow-sm border-b border-gray-100' : 'bg-white/95 backdrop-blur-sm'
    }`}>
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-18 py-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex flex-col leading-none">
              <span className="text-[22px] font-black text-black tracking-tighter">
                AUTO<span className="text-gray-400">ELITE</span>
              </span>
              <span className="text-[9px] font-semibold tracking-[0.2em] text-gray-400 uppercase">
                Premium Showroom
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {[
              { label: 'Home', path: '/' },
              { label: 'Vehicles', path: '/cars' },
            ].map(link => (
              <Link key={link.path} to={link.path}
                className={`text-[13px] font-semibold tracking-wide uppercase transition-colors ${
                  isActive(link.path)
                    ? 'text-black border-b-2 border-black pb-0.5'
                    : 'text-gray-400 hover:text-black'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {user?.role === 'admin' && (
              <Link to="/admin"
                className={`text-[13px] font-semibold tracking-wide uppercase transition-colors ${
                  isActive('/admin')
                    ? 'text-black border-b-2 border-black pb-0.5'
                    : 'text-gray-400 hover:text-black'
                }`}
              >
                Admin
              </Link>
            )}
            {user?.role === 'dealer' && (
              <Link to="/dealer"
                className={`text-[13px] font-semibold tracking-wide uppercase transition-colors ${
                  isActive('/dealer')
                    ? 'text-black border-b-2 border-black pb-0.5'
                    : 'text-gray-400 hover:text-black'
                }`}
              >
                Dealer Panel
              </Link>
            )}
          </nav>

          {/* Auth */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-black">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex flex-col leading-none">
                    <span className="text-black text-sm font-bold">
                      {user.name.split(' ')[0]}
                    </span>
                    <span className="text-gray-400 text-[10px] font-semibold uppercase tracking-wider">
                      {user.role}
                    </span>
                  </div>
                </div>
                <button onClick={handleLogout}
                  className="text-[12px] font-semibold uppercase tracking-wider text-gray-400 hover:text-black transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login"
                  className="text-[12px] font-semibold uppercase tracking-wider text-gray-500 hover:text-black transition-colors"
                >
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-[12px] py-2.5 px-6">
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
          >
            <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-8 flex flex-col gap-6">
          {[
            { label: 'Home', path: '/' },
            { label: 'Vehicles', path: '/cars' },
          ].map(link => (
            <Link key={link.path} to={link.path}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-bold uppercase tracking-wider text-gray-700"
            >
              {link.label}
            </Link>
          ))}
          {user?.role === 'admin' && (
            <Link to="/admin" onClick={() => setMenuOpen(false)} className="text-sm font-bold uppercase tracking-wider text-gray-700">
              Admin
            </Link>
          )}
          {user?.role === 'dealer' && (
            <Link to="/dealer" onClick={() => setMenuOpen(false)} className="text-sm font-bold uppercase tracking-wider text-gray-700">
              Dealer Panel
            </Link>
          )}
          <div className="border-t border-gray-100 pt-6">
            {user ? (
              <button onClick={() => { setMenuOpen(false); handleLogout() }}
                className="text-sm font-bold uppercase tracking-wider text-red-500"
              >
                Logout
              </button>
            ) : (
              <div className="flex flex-col gap-4">
                <Link to="/login" onClick={() => setMenuOpen(false)} className="text-sm font-bold uppercase tracking-wider text-gray-700">
                  Login
                </Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-primary justify-center">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar