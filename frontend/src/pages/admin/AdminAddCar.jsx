import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from '../../utils/axios'

const AdminAddCar = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [images, setImages] = useState([])
  const [form, setForm] = useState({
    name: '', brand: '', price: '', year: '',
    mileage: '', fuelType: 'Petrol', transmission: 'Automatic',
    color: '', category: 'Sedan', description: '',
    isFeatured: false, inStock: true,
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const formData = new FormData()
      Object.keys(form).forEach(key => formData.append(key, form[key]))
      images.forEach(img => formData.append('images', img))
      await axios.post('/cars', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      navigate('/admin/cars')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add vehicle')
    } finally {
      setLoading(false)
    }
  }

  const inputClass = "w-full bg-white text-black border border-gray-200 px-4 py-3 text-sm font-medium focus:outline-none focus:border-black transition-colors"
  const selectClass = "w-full bg-white text-black border border-gray-200 px-4 py-3 text-sm font-medium focus:outline-none focus:border-black transition-colors appearance-none"
  const labelClass = "text-[10px] font-black text-black uppercase tracking-widest mb-2 block"

  return (
    <div className="bg-[#f8f8f6] min-h-screen pt-[72px]">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10 py-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <span className="tag">Admin Panel</span>
            <div className="divider" />
            <h1 className="text-5xl font-black text-black tracking-tighter">
              Add Vehicle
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
          {/* Basic Info */}
          <div className="bg-white border border-gray-200 p-8 mb-6">
            <h2 className="text-[11px] font-black text-black uppercase tracking-[0.2em] mb-8 pb-4 border-b border-gray-100">
              Basic Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={labelClass}>Vehicle Name *</label>
                <input type="text" className={inputClass}
                  placeholder="Toyota Corolla Altis"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label className={labelClass}>Brand *</label>
                <select className={selectClass} value={form.brand}
                  onChange={e => setForm({ ...form, brand: e.target.value })} required>
                  <option value="">Select Brand</option>
                  {['Toyota', 'Honda', 'Suzuki', 'Kia', 'MG', 'Changan', 'Hyundai', 'Other'].map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Price (PKR) *</label>
                <input type="number" className={inputClass}
                  placeholder="8500000"
                  value={form.price}
                  onChange={e => setForm({ ...form, price: e.target.value })} required />
              </div>
              <div>
                <label className={labelClass}>Year *</label>
                <input type="number" className={inputClass}
                  placeholder="2024"
                  value={form.year}
                  onChange={e => setForm({ ...form, year: e.target.value })} required />
              </div>
              <div>
                <label className={labelClass}>Color</label>
                <input type="text" className={inputClass}
                  placeholder="Pearl White"
                  value={form.color}
                  onChange={e => setForm({ ...form, color: e.target.value })} />
              </div>
              <div>
                <label className={labelClass}>Mileage</label>
                <input type="text" className={inputClass}
                  placeholder="0 km"
                  value={form.mileage}
                  onChange={e => setForm({ ...form, mileage: e.target.value })} />
              </div>
            </div>
          </div>

          {/* Specs */}
          <div className="bg-white border border-gray-200 p-8 mb-6">
            <h2 className="text-[11px] font-black text-black uppercase tracking-[0.2em] mb-8 pb-4 border-b border-gray-100">
              Specifications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

          {/* Description */}
          <div className="bg-white border border-gray-200 p-8 mb-6">
            <h2 className="text-[11px] font-black text-black uppercase tracking-[0.2em] mb-8 pb-4 border-b border-gray-100">
              Description
            </h2>
            <textarea
              className={`${inputClass} h-32 resize-none`}
              placeholder="Enter vehicle description..."
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
            />
          </div>

          {/* Images */}
          <div className="bg-white border border-gray-200 p-8 mb-6">
            <h2 className="text-[11px] font-black text-black uppercase tracking-[0.2em] mb-8 pb-4 border-b border-gray-100">
              Vehicle Images
            </h2>
            <div
              className="border-2 border-dashed border-gray-200 hover:border-black p-12 text-center cursor-pointer transition-colors"
              onClick={() => document.getElementById('imgInput').click()}
            >
              <div className="w-12 h-12 border-2 border-gray-200 flex items-center justify-center mx-auto mb-4">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
              </div>
              <p className="text-black font-black text-sm uppercase tracking-widest mb-1">
                Click to Upload Images
              </p>
              <p className="text-gray-400 text-xs font-medium">
                Maximum 5 images — JPG or PNG format
              </p>
              <input id="imgInput" type="file" multiple accept="image/*"
                className="hidden"
                onChange={e => setImages(Array.from(e.target.files))}
              />
            </div>
            {images.length > 0 && (
              <div className="flex gap-3 mt-6 flex-wrap items-center">
                {images.map((img, i) => (
                  <div key={i} className="w-20 h-14 overflow-hidden border border-gray-200">
                    <img src={URL.createObjectURL(img)} className="w-full h-full object-cover" />
                  </div>
                ))}
                <span className="text-green-700 text-xs font-black uppercase tracking-widest">
                  {images.length} image(s) ready
                </span>
              </div>
            )}
          </div>

          {/* Settings */}
          <div className="bg-white border border-gray-200 p-8 mb-8">
            <h2 className="text-[11px] font-black text-black uppercase tracking-[0.2em] mb-8 pb-4 border-b border-gray-100">
              Settings
            </h2>
            <div className="flex gap-12">
              <label className="flex items-center gap-4 cursor-pointer group">
                <div className="relative">
                  <input type="checkbox" checked={form.isFeatured}
                    onChange={e => setForm({ ...form, isFeatured: e.target.checked })}
                    className="sr-only peer" />
                  <div className="w-10 h-6 bg-gray-200 peer-checked:bg-black transition-colors" />
                  <div className="absolute top-1 left-1 w-4 h-4 bg-white transition-transform peer-checked:translate-x-4" />
                </div>
                <span className="text-black font-black text-xs uppercase tracking-widest">
                  Mark as Featured
                </span>
              </label>
              <label className="flex items-center gap-4 cursor-pointer group">
                <div className="relative">
                  <input type="checkbox" checked={form.inStock}
                    onChange={e => setForm({ ...form, inStock: e.target.checked })}
                    className="sr-only peer" />
                  <div className="w-10 h-6 bg-gray-200 peer-checked:bg-black transition-colors" />
                  <div className="absolute top-1 left-1 w-4 h-4 bg-white transition-transform peer-checked:translate-x-4" />
                </div>
                <span className="text-black font-black text-xs uppercase tracking-widest">
                  Available In Stock
                </span>
              </label>
            </div>
          </div>

          {/* Submit */}
          <button type="submit" disabled={loading} className="btn-primary disabled:opacity-50 w-full justify-center py-4">
            {loading ? 'Adding Vehicle...' : 'Add Vehicle to Showroom'}
            {!loading && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            )}
          </button>
        </motion.form>
      </div>
    </div>
  )
}

export default AdminAddCar