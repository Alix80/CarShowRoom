import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from '../utils/axios'
import CarCard from '../components/CarCard'
import Loader from '../components/Loader'

const Cars = () => {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams] = useSearchParams()

  const [filters, setFilters] = useState({
    search: '',
    brand: searchParams.get('brand') || '',
    category: searchParams.get('category') || '',
    minPrice: '',
    maxPrice: '',
  })

  const fetchCars = (f = filters) => {
    setLoading(true)
    const params = {}
    if (f.search) params.search = f.search
    if (f.brand) params.brand = f.brand
    if (f.category) params.category = f.category
    if (f.minPrice) params.minPrice = f.minPrice
    if (f.maxPrice) params.maxPrice = f.maxPrice
    axios.get('/cars', { params })
      .then(res => setCars(res.data))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchCars()
    }, 0)
    return () => clearTimeout(timer)
  }, [])

  const handleReset = () => {
    const r = { search: '', brand: '', category: '', minPrice: '', maxPrice: '' }
    setFilters(r)
    fetchCars(r)
  }

  const inputClass = "w-full bg-white text-black border border-gray-200 px-4 py-3 text-sm font-medium focus:outline-none focus:border-black transition-colors"
  const selectClass = "w-full bg-white text-black border border-gray-200 px-4 py-3 text-sm font-medium focus:outline-none focus:border-black transition-colors appearance-none"

  return (
    <div className="bg-white min-h-screen pt-[72px]">

      {/* Header */}
      <div className="bg-[#f8f8f6] border-b border-gray-200 py-16">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="tag">Our Collection</span>
            <div className="divider" />
            <div className="flex items-end justify-between">
              <h1 className="text-6xl font-black text-black tracking-tighter">
                All Vehicles
              </h1>
              <span className="text-gray-400 text-sm font-semibold mb-2">
                {cars.length} vehicles found
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 lg:px-10 py-12">

        {/* Filters */}
        <div className="border border-gray-200 p-8 mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
            <input type="text" placeholder="Search vehicles..."
              value={filters.search}
              onChange={e => setFilters({ ...filters, search: e.target.value })}
              className={inputClass}
            />
            <select value={filters.brand}
              onChange={e => setFilters({ ...filters, brand: e.target.value })}
              className={selectClass}
            >
              <option value="">All Brands</option>
              {['Toyota', 'Honda', 'Suzuki', 'Kia', 'MG', 'Changan'].map(b => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
            <select value={filters.category}
              onChange={e => setFilters({ ...filters, category: e.target.value })}
              className={selectClass}
            >
              <option value="">All Categories</option>
              {['Sedan', 'SUV', 'Sports', 'Luxury', 'Hatchback'].map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input type="number" placeholder="Min Price (PKR)"
              value={filters.minPrice}
              onChange={e => setFilters({ ...filters, minPrice: e.target.value })}
              className={inputClass}
            />
            <input type="number" placeholder="Max Price (PKR)"
              value={filters.maxPrice}
              onChange={e => setFilters({ ...filters, maxPrice: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="flex gap-4">
            <button onClick={() => fetchCars()} className="btn-primary py-3 px-8">
              Search
            </button>
            <button onClick={handleReset} className="btn-outline py-3 px-8">
              Reset
            </button>
          </div>
        </div>

        {/* Grid */}
        {loading ? <Loader /> : cars.length === 0 ? (
          <div className="text-center py-32 border border-gray-100">
            <div className="w-16 h-16 border-2 border-gray-200 flex items-center justify-center mx-auto mb-6">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </div>
            <p className="text-black font-black text-2xl tracking-tight mb-2">No Vehicles Found</p>
            <p className="text-gray-400 text-sm font-medium">Try adjusting your search filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car, i) => (
              <motion.div key={car._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <CarCard car={car} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Cars