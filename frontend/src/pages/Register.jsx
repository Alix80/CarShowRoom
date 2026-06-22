import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from '../utils/axios'
import { useAuth } from '../context/AuthContext'

const Register = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [touched, setTouched] = useState(false)

  // ═══ Password Rules ═══
  const rules = [
    { label: 'At least 8 characters',        test: p => p.length >= 8 },
    { label: 'One uppercase letter (A-Z)',    test: p => /[A-Z]/.test(p) },
    { label: 'One lowercase letter (a-z)',    test: p => /[a-z]/.test(p) },
    { label: 'One number (0-9)',              test: p => /[0-9]/.test(p) },
    { label: 'One special character (!@#$)',  test: p => /[!@#$%^&*]/.test(p) },
  ]

  const passedRules = rules.filter(r => r.test(form.password))
  const strength = passedRules.length

  const strengthConfig = {
    0: { label: '',          color: 'bg-gray-200',  width: '0%' },
    1: { label: 'Very Weak', color: 'bg-red-500',   width: '20%' },
    2: { label: 'Weak',      color: 'bg-orange-400', width: '40%' },
    3: { label: 'Fair',      color: 'bg-yellow-400', width: '60%' },
    4: { label: 'Strong',    color: 'bg-blue-500',   width: '80%' },
    5: { label: 'Very Strong', color: 'bg-green-500', width: '100%' },
  }

  const isPasswordValid = strength === 5

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTouched(true)
    if (!isPasswordValid) return
    setLoading(true)
    setError('')
    try {
      const { data } = await axios.post('/auth/register', form)
      login(data)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.')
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
            Join<br />
            AutoElite<br />
            Today.
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs font-light">
            Create your account and get exclusive access to Pakistan's finest collection of premium vehicles.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {[
            { title: 'Exclusive Access',   desc: 'Browse our full premium collection' },
            { title: 'Book Test Drives',   desc: 'Schedule at your convenience' },
            { title: 'Purchase Support',   desc: 'Dedicated sales assistance' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4 border-t border-white/5 pt-4">
              <div className="w-6 h-6 bg-white flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <div>
                <p className="text-white font-black text-sm">{item.title}</p>
                <p className="text-gray-600 text-xs font-medium mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right — Form */}
      <div className="flex-1 flex items-center justify-center px-8 py-16 overflow-y-auto">
        <div className="w-full max-w-md">

          {/* Header */}
          <div className="mb-10">
            <span className="tag">Get Started</span>
            <div className="divider" />
            <h1 className="text-4xl font-black text-black tracking-tighter">
              Create Account
            </h1>
            <p className="text-gray-400 text-sm font-medium mt-2">
              Fill in your details to create your account
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="border-l-4 border-red-500 bg-red-50 text-red-600 px-4 py-3 mb-6 text-xs font-semibold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">

            {/* Name */}
            <div>
              <label className="text-[10px] font-black text-black uppercase tracking-widest mb-2 block">
                Full Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full bg-white text-black border border-gray-200 px-4 py-3.5 text-sm font-medium focus:outline-none focus:border-black transition-colors"
                placeholder="Enter your full name"
                required
              />
            </div>

            {/* Email */}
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

            {/* Phone */}
            <div>
              <label className="text-[10px] font-black text-black uppercase tracking-widest mb-2 block">
                Phone Number
              </label>
              <input
                type="text"
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-white text-black border border-gray-200 px-4 py-3.5 text-sm font-medium focus:outline-none focus:border-black transition-colors"
                placeholder="03001234567"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-[10px] font-black text-black uppercase tracking-widest mb-2 block">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => {
                    setForm({ ...form, password: e.target.value })
                    setTouched(true)
                  }}
                  className={`w-full bg-white text-black border px-4 py-3.5 pr-12 text-sm font-medium focus:outline-none transition-colors ${
                    touched && !isPasswordValid && form.password
                      ? 'border-red-300 focus:border-red-500'
                      : touched && isPasswordValid
                      ? 'border-green-400 focus:border-green-500'
                      : 'border-gray-200 focus:border-black'
                  }`}
                  placeholder="Create a strong password"
                  required
                />
                {/* Show/Hide toggle */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-colors"
                >
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
                      <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>

              {/* Strength Bar */}
              {form.password && (
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                      Password Strength
                    </span>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${
                      strength <= 2 ? 'text-red-500' :
                      strength === 3 ? 'text-yellow-500' :
                      strength === 4 ? 'text-blue-500' :
                      'text-green-500'
                    }`}>
                      {strengthConfig[strength].label}
                    </span>
                  </div>
                  {/* Bar */}
                  <div className="h-1.5 bg-gray-100 w-full">
                    <div
                      className={`h-full transition-all duration-500 ${strengthConfig[strength].color}`}
                      style={{ width: strengthConfig[strength].width }}
                    />
                  </div>
                </div>
              )}

              {/* Rules Checklist */}
              {(touched && form.password) && (
                <div className="mt-4 bg-white border border-gray-100 p-4">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">
                    Password Requirements
                  </p>
                  <div className="flex flex-col gap-2">
                    {rules.map((rule, i) => {
                      const passed = rule.test(form.password)
                      return (
                        <div key={i} className="flex items-center gap-3">
                          <div className={`w-4 h-4 flex items-center justify-center flex-shrink-0 transition-all ${
                            passed ? 'bg-black' : 'border border-gray-200'
                          }`}>
                            {passed && (
                              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                                <polyline points="20 6 9 17 4 12"/>
                              </svg>
                            )}
                          </div>
                          <span className={`text-xs font-medium transition-colors ${
                            passed ? 'text-black' : 'text-gray-300'
                          }`}>
                            {rule.label}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* All passed message */}
              {isPasswordValid && (
                <div className="mt-3 flex items-center gap-2 text-green-600">
                  <div className="w-4 h-4 bg-green-500 flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest">
                    Password meets all requirements
                  </span>
                </div>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !isPasswordValid}
              className="btn-primary justify-center py-4 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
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

          {/* Login Link */}
          <p className="text-center text-gray-400 text-sm font-medium">
            Already have an account?{' '}
            <Link to="/login" className="text-black font-black hover:underline">
              Sign In
            </Link>
          </p>

          {/* Terms */}
          <p className="text-center text-gray-300 text-xs font-medium mt-6">
            By creating an account, you agree to our{' '}
            <span className="text-gray-400 font-bold">Terms of Service</span>
            {' '}and{' '}
            <span className="text-gray-400 font-bold">Privacy Policy</span>
          </p>

        </div>
      </div>
    </div>
  )
}

export default Register