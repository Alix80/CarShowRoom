import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import axios from '../utils/axios'
import { useAuth } from '../context/AuthContext'

// ═══ BOOKING MODAL ═══
const BookingModal = ({ car, type, onClose }) => {
  const { user } = useAuth()
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    message: '',
    preferredDate: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const titles = {
    test_drive: 'Book Test Drive',
    enquiry:    'Contact Dealer',
    purchase:   'Purchase Enquiry',
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await axios.post('/bookings', { car: car._id, type, ...form })
      setSuccess(true)
    } catch (err) {
      setError(err.response?.data?.message || 'Request failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputClass = "w-full bg-[#f8f8f6] text-black border border-gray-200 px-4 py-3 text-sm font-medium focus:outline-none focus:border-black transition-colors"

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center px-4"
        style={{ background: 'rgba(0,0,0,0.6)' }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.3 }}
          className="bg-white w-full max-w-md shadow-2xl"
          onClick={e => e.stopPropagation()}
        >
          {success ? (
            <div className="text-center py-16 px-8">
              <div className="w-16 h-16 bg-black flex items-center justify-center mx-auto mb-6">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <h2 className="text-2xl font-black text-black tracking-tight mb-3">
                Request Submitted
              </h2>
              <p className="text-gray-400 text-sm font-medium mb-8 leading-relaxed">
                Our team will contact you within 24 hours to confirm your request.
              </p>
              <button onClick={onClose} className="btn-primary mx-auto">
                Done
              </button>
            </div>
          ) : (
            <>
              {/* Modal Header */}
              <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
                <div>
                  <h2 className="text-lg font-black text-black uppercase tracking-wider">
                    {titles[type]}
                  </h2>
                  <p className="text-gray-400 text-xs font-semibold mt-0.5 uppercase tracking-widest">
                    {car.name}
                  </p>
                </div>
                <button onClick={onClose}
                  className="w-8 h-8 border border-gray-200 hover:border-black flex items-center justify-center transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>

              <div className="px-8 py-6">
                {error && (
                  <div className="bg-red-50 border-l-4 border-red-500 text-red-600 px-4 py-3 mb-6 text-xs font-semibold">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div>
                    <label className="text-black text-[10px] font-black mb-2 block uppercase tracking-widest">
                      Full Name *
                    </label>
                    <input type="text" className={inputClass}
                      value={form.name} placeholder="Enter your full name"
                      onChange={e => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div>
                    <label className="text-black text-[10px] font-black mb-2 block uppercase tracking-widest">
                      Email Address *
                    </label>
                    <input type="email" className={inputClass}
                      value={form.email} placeholder="your@email.com"
                      onChange={e => setForm({ ...form, email: e.target.value })} required />
                  </div>
                  <div>
                    <label className="text-black text-[10px] font-black mb-2 block uppercase tracking-widest">
                      Phone Number *
                    </label>
                    <input type="text" className={inputClass}
                      value={form.phone} placeholder="03001234567"
                      onChange={e => setForm({ ...form, phone: e.target.value })} required />
                  </div>

                  {type === 'test_drive' && (
                    <div>
                      <label className="text-black text-[10px] font-black mb-2 block uppercase tracking-widest">
                        Preferred Date *
                      </label>
                      <input type="date" className={inputClass}
                        value={form.preferredDate}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={e => setForm({ ...form, preferredDate: e.target.value })} required />
                    </div>
                  )}

                  <div>
                    <label className="text-black text-[10px] font-black mb-2 block uppercase tracking-widest">
                      Message (Optional)
                    </label>
                    <textarea className={`${inputClass} h-20 resize-none`}
                      placeholder="Any questions or special requests..."
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  {/* Car Summary */}
                  <div className="bg-[#f8f8f6] border border-gray-200 p-4 flex items-center justify-between">
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-0.5">
                        Selected Vehicle
                      </p>
                      <p className="text-black font-black text-sm">{car.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-0.5">
                        Price
                      </p>
                      <p className="text-black font-black text-sm">
                        PKR {car.price?.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <button type="submit" disabled={loading}
                    className="btn-primary justify-center disabled:opacity-50"
                  >
                    {loading ? 'Submitting...' : 'Submit Request'}
                    {!loading && (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    )}
                  </button>
                </form>
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

// ═══ MAIN COMPONENT ═══
const CarDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [car, setCar] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeImg, setActiveImg] = useState(0)
  const [modal, setModal] = useState(null)

  useEffect(() => {
    axios.get(`/cars/${id}`)
      .then(res => setCar(res.data))
      .catch(() => navigate('/cars'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 bg-white pt-[72px]">
      <div className="w-8 h-8 border-2 border-gray-200 border-t-black animate-spin" />
      <p className="text-gray-400 text-xs font-black uppercase tracking-widest">Loading</p>
    </div>
  )

  if (!car) return null

  const handleAction = (type) => {
    if (!user) { navigate('/login'); return }
    setModal(type)
  }

  return (
    <div className="bg-white min-h-screen pt-[72px]">

      {/* Modal */}
      {modal && (
        <BookingModal car={car} type={modal} onClose={() => setModal(null)} />
      )}

      {/* Breadcrumb */}
      <div className="bg-[#f8f8f6] border-b border-gray-200 py-4">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10 flex items-center gap-3">
          <button onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-400 hover:text-black text-xs font-bold uppercase tracking-widest transition-colors group"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
              className="group-hover:-translate-x-1 transition-transform">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back
          </button>
          <span className="text-gray-200">/</span>
          <span className="text-gray-400 text-xs font-semibold uppercase tracking-widest">{car.brand}</span>
          <span className="text-gray-200">/</span>
          <span className="text-black text-xs font-black uppercase tracking-widest">{car.name}</span>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

          {/* ═══ LEFT — Images ═══ */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Main Image */}
            <div className="bg-[#f2f2f0] h-[420px] overflow-hidden mb-3 border border-gray-100">
              {car.images?.length > 0 ? (
                <img
                  src={`http://localhost:5000/uploads/${car.images[activeImg]}`}
                  alt={car.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                  <div className="w-20 h-20 border-2 border-gray-200 flex items-center justify-center">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5">
                      <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h2l2-3h6l2 3h2a2 2 0 012 2v6a2 2 0 01-2 2h-2"/>
                      <circle cx="7.5" cy="17.5" r="2.5"/>
                      <circle cx="16.5" cy="17.5" r="2.5"/>
                    </svg>
                  </div>
                  <span className="text-gray-300 text-xs font-black uppercase tracking-widest">
                    No Image Available
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {car.images?.length > 1 && (
              <div className="flex gap-2 mb-8">
                {car.images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)}
                    className={`w-20 h-14 overflow-hidden border-2 transition-all ${
                      activeImg === i ? 'border-black' : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img src={`http://localhost:5000/uploads/${img}`}
                      className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Quick Specs */}
            <div className="grid grid-cols-3 gap-px bg-gray-200">
              {[
                { label: 'Fuel Type', val: car.fuelType },
                { label: 'Gearbox', val: car.transmission },
                { label: 'Model Year', val: car.year },
              ].map((f, i) => (
                <div key={i} className="bg-white p-5 text-center">
                  <p className="text-gray-300 text-[9px] font-black uppercase tracking-widest mb-2">
                    {f.label}
                  </p>
                  <p className="text-black font-black text-sm uppercase tracking-wide">{f.val}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ═══ RIGHT — Info ═══ */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Badges */}
            <div className="flex gap-2 mb-6">
              {car.isFeatured && (
                <span className="bg-black text-white text-[10px] font-black px-3 py-1.5 uppercase tracking-widest">
                  Featured
                </span>
              )}
              <span className="border border-gray-200 text-gray-500 text-[10px] font-black px-3 py-1.5 uppercase tracking-widest">
                {car.category}
              </span>
              <span className={`text-[10px] font-black px-3 py-1.5 uppercase tracking-widest ${
                car.inStock
                  ? 'bg-green-50 text-green-700 border border-green-200'
                  : 'bg-red-50 text-red-600 border border-red-200'
              }`}>
                {car.inStock ? 'In Stock' : 'Sold Out'}
              </span>
            </div>

            {/* Title */}
            <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">
              {car.brand}
            </span>
            <h1 className="text-5xl font-black text-black tracking-tighter mt-1 mb-2 leading-tight">
              {car.name}
            </h1>
            <p className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-10">
              {car.year} Model
            </p>

            {/* Price */}
            <div className="border-l-4 border-black pl-6 mb-10">
              <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1">
                Starting Price
              </p>
              <p className="text-5xl font-black text-black tracking-tighter">
                PKR {car.price.toLocaleString()}
              </p>
              <p className="text-gray-300 text-xs font-medium mt-2">
                Price may vary. Contact dealer for final quote.
              </p>
            </div>

            {/* Full Specs */}
            <div className="mb-10">
              <h3 className="text-[10px] font-black text-black uppercase tracking-[0.2em] mb-4">
                Specifications
              </h3>
              <div className="border border-gray-100">
                {[
                  { label: 'Brand', value: car.brand },
                  { label: 'Model Year', value: car.year },
                  { label: 'Color', value: car.color || 'N/A' },
                  { label: 'Mileage', value: car.mileage || 'N/A' },
                  { label: 'Fuel Type', value: car.fuelType },
                  { label: 'Transmission', value: car.transmission },
                  { label: 'Category', value: car.category },
                  { label: 'Availability', value: car.inStock ? 'In Stock' : 'Sold Out' },
                ].map((spec, i) => (
                  <div key={i}
                    className={`flex justify-between items-center px-5 py-3.5 ${
                      i % 2 === 0 ? 'bg-[#f8f8f6]' : 'bg-white'
                    }`}
                  >
                    <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">
                      {spec.label}
                    </span>
                    <span className="text-black text-xs font-black uppercase tracking-wider">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            {car.description && (
              <div className="mb-10">
                <h3 className="text-[10px] font-black text-black uppercase tracking-[0.2em] mb-4">
                  About This Vehicle
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed border-l-2 border-gray-200 pl-4">
                  {car.description}
                </p>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-col gap-3 mb-8">
              <button
                onClick={() => handleAction('test_drive')}
                disabled={!car.inStock}
                className="btn-primary justify-center disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Book Test Drive
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
              <button
                onClick={() => handleAction('purchase')}
                disabled={!car.inStock}
                className="btn-outline justify-center disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Purchase This Vehicle
              </button>
              <button
                onClick={() => handleAction('enquiry')}
                className="w-full py-3.5 text-[12px] font-bold uppercase tracking-widest text-gray-400 hover:text-black border border-gray-200 hover:border-black transition-all"
              >
                Contact Dealer
              </button>
            </div>

            {/* Login Notice */}
            {!user && (
              <p className="text-gray-400 text-xs font-medium text-center border border-gray-100 py-3">
                Please{' '}
                <Link to="/login" className="text-black font-black hover:underline">
                  login
                </Link>{' '}
                to make a booking request
              </p>
            )}

            {/* Trust Strip */}
            <div className="grid grid-cols-3 gap-px bg-gray-100 mt-8">
              {[
                { label: 'Verified Quality' },
                { label: 'Best Price' },
                { label: 'After-Sale Care' },
              ].map((b, i) => (
                <div key={i} className="bg-white py-4 text-center">
                  <p className="text-black text-[9px] font-black uppercase tracking-widest">
                    {b.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default CarDetail