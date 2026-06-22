import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from '../../utils/axios'

const AdminCars = () => {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('/cars')
      .then(res => setCars(res.data))
      .finally(() => setLoading(false))
  }, [])

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This action cannot be undone.`)) return
    try {
      await axios.delete(`/cars/${id}`)
      setCars(cars.filter(c => c._id !== id))
    } catch (err) {
      alert('Delete failed: ' + err.response?.data?.message)
    }
  }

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
              All Vehicles
            </h1>
            <p className="text-gray-400 font-semibold mt-2 text-sm uppercase tracking-widest">
              {cars.length} vehicles total
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/admin" className="btn-outline py-3 px-6 text-sm">
              Dashboard
            </Link>
            <Link to="/admin/cars/add" className="btn-primary py-3 px-6 text-sm">
              Add Vehicle
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </Link>
          </div>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white border border-gray-200"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#f8f8f6] border-b border-gray-200">
                <tr>
                  {['Vehicle', 'Brand', 'Category', 'Price', 'Featured', 'Stock', 'Actions'].map(h => (
                    <th key={h}
                      className="text-left text-[10px] text-gray-400 font-black px-6 py-4 uppercase tracking-widest"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cars.map((car, i) => (
                  <motion.tr
                    key={car._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-t border-gray-100 hover:bg-[#f8f8f6] transition-colors"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-11 bg-[#f2f2f0] overflow-hidden flex-shrink-0">
                          {car.images?.length > 0 ? (
                            <img
                              src={`http://localhost:5000/uploads/${car.images[0]}`}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5">
                                <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h2l2-3h6l2 3h2a2 2 0 012 2v6a2 2 0 01-2 2h-2"/>
                              </svg>
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="text-black font-black text-sm">{car.name}</p>
                          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">
                            {car.year}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-gray-500 text-xs font-black uppercase tracking-widest">
                      {car.brand}
                    </td>
                    <td className="px-6 py-5">
                      <span className="border border-gray-200 text-gray-500 text-[10px] font-black px-2.5 py-1 uppercase tracking-widest">
                        {car.category}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-black font-black text-sm">
                      PKR {car.price.toLocaleString()}
                    </td>
                    <td className="px-6 py-5">
                      <span className={`text-[10px] font-black px-2.5 py-1 uppercase tracking-widest ${
                        car.isFeatured
                          ? 'bg-black text-white'
                          : 'bg-gray-100 text-gray-400'
                      }`}>
                        {car.isFeatured ? 'Featured' : 'No'}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`text-[10px] font-black px-2.5 py-1 uppercase tracking-widest ${
                        car.inStock
                          ? 'bg-green-50 text-green-700'
                          : 'bg-red-50 text-red-600'
                      }`}>
                        {car.inStock ? 'In Stock' : 'Sold Out'}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex gap-2">
                        <Link to={`/admin/cars/edit/${car._id}`}
                          className="bg-black text-white text-[10px] font-black px-3 py-2 uppercase tracking-widest hover:bg-gray-700 transition-colors"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(car._id, car.name)}
                          className="border border-red-200 text-red-500 hover:bg-red-500 hover:text-white text-[10px] font-black px-3 py-2 uppercase tracking-widest transition-all"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>

            {cars.length === 0 && (
              <div className="text-center py-20 border-t border-gray-100">
                <p className="text-black font-black text-xl tracking-tight mb-2">No Vehicles Found</p>
                <p className="text-gray-400 text-sm font-medium">Add your first vehicle to get started</p>
              </div>
            )}
          </div>
        </motion.div>

      </div>
    </div>
  )
}

export default AdminCars