import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from '../utils/axios'
import { useAuth } from '../context/AuthContext'

const Login = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const { data } = await axios.post('/auth/login', form)
      login(data)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f8f8f6] flex pt-[72px]">

      {/* Left — Branding */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-black p-16">
        <div>
          <span className="text-[22px] font-black text-white tracking-tighter">
            AUTO<span className="text-gray-500">ELITE</span>
          </span>
        </div>
        <div>
          <div className="w-12 h-0.5 bg-white mb-8" />
          <h2 className="text-5xl font-black text-white tracking-tighter leading-tight mb-6">
            Pakistan's<br />
            Premier<br />
            Showroom.
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs font-light">
            Access your account to explore our exclusive collection of premium vehicles and manage your bookings.
          </p>
        </div>
        <div className="flex gap-12">
          {[
            { num: '500+', label: 'Vehicles' },
            { num: '10+', label: 'Brands' },
            { num: '5K+', label: 'Clients' },
          ].map((s, i) => (
            <div key={i}>
              <div className="text-2xl font-black text-white">{s.num}</div>
              <div className="text-gray-600 text-xs font-bold uppercase tracking-widest mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right — Form */}
      <div className="flex-1 flex items-center justify-center px-8 py-16">
        <div className="w-full max-w-md">

          {/* Header */}
          <div className="mb-12">
            <span className="tag">Welcome Back</span>
            <div className="divider" />
            <h1 className="text-4xl font-black text-black tracking-tighter">
              Sign In
            </h1>
            <p className="text-gray-400 text-sm font-medium mt-2">
              Enter your credentials to access your account
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="border-l-4 border-red-500 bg-red-50 text-red-600 px-4 py-3 mb-8 text-xs font-semibold">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <label className="text-[10px] font-black text-black uppercase tracking-widest mb-2 block">
                Email Address
              </label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full bg-white text-black border border-gray-200 px-4 py-3.5 text-sm font-medium focus:outline-none focus:border-black transition-colors"
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-black uppercase tracking-widest mb-2 block">
                Password
              </label>
              <input
                type="password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                className="w-full bg-white text-black border border-gray-200 px-4 py-3.5 text-sm font-medium focus:outline-none focus:border-black transition-colors"
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary justify-center py-4 disabled:opacity-50 mt-2"
            >
              {loading ? 'Signing In...' : 'Sign In'}
              {!loading && (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-gray-300 text-xs font-bold uppercase tracking-widest">or</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Register Link */}
          <p className="text-center text-gray-400 text-sm font-medium">
            Don't have an account?{' '}
            <Link to="/register"
              className="text-black font-black hover:underline"
            >
              Create Account
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}

export default Login