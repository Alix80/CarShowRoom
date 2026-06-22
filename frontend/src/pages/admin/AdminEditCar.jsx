import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from '../../utils/axios'

const AdminEditCar = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: '', brand: '', price: '', year: '',
    mileage: '', fuelType: 'Petrol', transmission: 'Automatic',
    color: '', category: 'Sedan', description: '',
    isFeatured: false, inStock: true,
  })

  useEffect(() => {
    axios.get(`/cars/${id}`)
      .then(res => {
        const car = res.data
        setForm({
          name: car.name, brand: car.brand,
          price: car.price, year: car.year,
          mileage: car.mileage || '', fuelType: car.fuelType,
          transmission: car.transmission, color: car.color || '',
          category: car.category, description: car.description || '',
          isFeatured: car.isFeatured, inStock: car.inStock,
        })
      })
      .finally(() => setFetching(false))
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await axios.put(`/cars/${id}`, form)
      navigate('/admin/cars')
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed')
    } finally {
      setLoading(false)
    }
  }

  const inputClass = "w-full bg-white text-black border border-gray-200 px-4 py-3 text-sm font-medium focus:outline-none focus:border-black transition-colors"
  const selectClass = "w-full bg-white text-black border border-gray-200 px-4 py-3 text-sm font-medium focus:outline-none focus:border-black transition-colors appearance-none"
  const labelClass = "text-[10px] font-black text-black uppercase tracking-widest mb-2 block"

  if (fetching) return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 bg-[#f8f8f6] pt-[72px]">
      <div className="w-8 h-8 border-2 border-gray-200 border-t-black animate-spin" />
      <p className="text-gray-400 text-xs font-black uppercase tracking-widest">Loading</p>
    </div>
  )

  return (
    <div className="bg-[#f8f8f6] min-h-screen pt-[72px]">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10 py-12">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <span className="tag">Admin Panel</span>
            <div className="divider" />
            <h1 className="text-5xl font-black text-black tracking-tighter">
              Edit Vehicle
            </h1>
          </div>
          <Link to="/admin/cars" className="btn-outline py-3 px-6 text-sm">
            Cancel
          </Link>
        </motion.div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-600 px-6 py-4 mb-8 text-sm font-semibold">
            {error}
          </div>
        )}

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
        >
          <div className="bg-white border border-gray-200 p-8 mb-6">
            <h2 className="text-[11px] font-black text-black uppercase tracking-[0.2em] mb-8 pb-4 border-b border-gray-100">
              Vehicle Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={labelClass}>Vehicle Name</label>
                <input type="text" className={inputClass} value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label className={labelClass}>Brand</label>
                <select className={selectClass} value={form.brand}
                  onChange={e => setForm({ ...form, brand: e.target.value })}>
                  {['Toyota', 'Honda', 'Suzuki', 'Kia', 'MG', 'Changan', 'Hyundai', 'Other'].map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Price (PKR)</label>
                <input type="number" className={inputClass} value={form.price}
                  onChange={e => setForm({ ...form, price: e.target.value })} required />
              </div>
              <div>
                <label className={labelClass}>Year</label>
                <input type="number" className={inputClass} value={form.year}
                  onChange={e => setForm({ ...form, year: e.target.value })} required />
              </div>
              <div>
                <label className={labelClass}>Color</label>
                <input type="text" className={inputClass} value={form.color}
                  onChange={e => setForm({ ...form, color: e.target.value })} />
              </div>
              <div>
                <label className={labelClass}>Mileage</label>
                <input type="text" className={inputClass} value={form.mileage}
                  onChange={e => setForm({ ...form, mileage: e.target.value })} />
              </div>
              <div>
                <label className={labelClass}>Category</label>
                <select className={selectClass} value={form.category}
                  onChange={e => setForm({ ...form, category: e.target.value })}>
                  {['Sedan', 'SUV', 'Sports', 'Luxury', 'Hatchback'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Fuel Type</label>
                <select className={selectClass} value={form.fuelType}
                  onChange={e => setForm({ ...form, fuelType: e.target.value })}>
                  {['Petrol', 'Diesel', 'Electric', 'Hybrid'].map(f => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Transmission</label>
                <select className={selectClass} value={form.transmission}
                  onChange={e => setForm({ ...form, transmission: e.target.value })}>
                  <option value="Automatic">Automatic</option>
                  <option value="Manual">Manual</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 p-8 mb-6">
            <h2 className="text-[11px] font-black text-black uppercase tracking-[0.2em] mb-8 pb-4 border-b border-gray-100">
              Description
            </h2>
            <textarea className={`${inputClass} h-32 resize-none`}
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })} />
          </div>

          <div className="bg-white border border-gray-200 p-8 mb-8">
            <h2 className="text-[11px] font-black text-black uppercase tracking-[0.2em] mb-8 pb-4 border-b border-gray-100">
              Settings
            </h2>
            <div className="flex gap-12">
              <label className="flex items-center gap-4 cursor-pointer">
                <div className="relative">
                  <input type="checkbox" checked={form.isFeatured}
                    onChange={e => setForm({ ...form, isFeatured: e.target.checked })}
                    className="sr-only peer" />
                  <div className="w-10 h-6 bg-gray-200 peer-checked:bg-black transition-colors" />
                  <div className="absolute top-1 left-1 w-4 h-4 bg-white transition-transform peer-checked:translate-x-4" />
                </div>
                <span className="text-black font-black text-xs uppercase tracking-widest">
                  Featured
                </span>
              </label>
              <label className="flex items-center gap-4 cursor-pointer">
                <div className="relative">
                  <input type="checkbox" checked={form.inStock}
                    onChange={e => setForm({ ...form, inStock: e.target.checked })}
                    className="sr-only peer" />
                  <div className="w-10 h-6 bg-gray-200 peer-checked:bg-black transition-colors" />
                  <div className="absolute top-1 left-1 w-4 h-4 bg-white transition-transform peer-checked:translate-x-4" />
                </div>
                <span className="text-black font-black text-xs uppercase tracking-widest">
                  In Stock
                </span>
              </label>
            </div>
          </div>

          <button type="submit" disabled={loading}
            className="btn-primary disabled:opacity-50 w-full justify-center py-4"
          >
            {loading ? 'Updating...' : 'Update Vehicle'}
            {!loading && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            )}
          </button>
        </motion.form>
      </div>
    </div>
  )
}

export default AdminEditCar