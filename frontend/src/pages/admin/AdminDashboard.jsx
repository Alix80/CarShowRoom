import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from '../../utils/axios'

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalCars: 0, featuredCars: 0, inStockCars: 0, brands: 0,
  })
  const [recentCars, setRecentCars] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('/cars').then(res => {
      const cars = res.data
      const brands = [...new Set(cars.map(c => c.brand))]
      setStats({
        totalCars: cars.length,
        featuredCars: cars.filter(c => c.isFeatured).length,
        inStockCars: cars.filter(c => c.inStock).length,
        brands: brands.length,
      })
      setRecentCars(cars.slice(0, 5))
    }).finally(() => setLoading(false))
  }, [])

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
            <span className="tag">Management</span>
            <div className="divider" />
            <h1 className="text-5xl font-black text-black tracking-tighter">
              Dashboard
            </h1>
          </div>
          <Link to="/admin/cars/add" className="btn-primary">
            Add New Vehicle
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </Link>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200 mb-10">
          {[
            { label: 'Total Vehicles', value: stats.totalCars,     sub: 'In showroom' },
            { label: 'Featured',       value: stats.featuredCars,  sub: 'On homepage' },
            { label: 'In Stock',       value: stats.inStockCars,   sub: 'Available now' },
            { label: 'Brands',         value: stats.brands,        sub: 'Active partners' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white p-8"
            >
              <div className="text-5xl font-black text-black tracking-tighter mb-2">
                {stat.value}
              </div>
              <div className="text-black font-black text-sm uppercase tracking-widest mb-1">
                {stat.label}
              </div>
              <div className="text-gray-400 text-xs font-medium">{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-200 mb-10">
          {[
            { to: '/admin/cars',      label: 'Manage Vehicles', desc: 'View, edit and delete all cars' },
            { to: '/admin/cars/add',  label: 'Add Vehicle',     desc: 'Upload new car with images' },
            { to: '/admin/bookings',  label: 'Bookings',        desc: 'Test drives and enquiries' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
            >
              <Link to={item.to}
                className="bg-white hover:bg-black group p-8 flex flex-col justify-between h-36 transition-all duration-300 block"
              >
                <div className="w-8 h-0.5 bg-black group-hover:bg-white transition-colors" />
                <div>
                  <h3 className="text-black group-hover:text-white font-black text-base uppercase tracking-wider mb-1 transition-colors">
                    {item.label}
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-400 text-xs font-medium transition-colors">
                    {item.desc}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Recent Vehicles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white border border-gray-200"
        >
          <div className="flex items-center justify-between px-8 py-5 border-b border-gray-100">
            <h2 className="text-black font-black text-sm uppercase tracking-widest">
              Recent Vehicles
            </h2>
            <Link to="/admin/cars"
              className="text-[11px] font-black uppercase tracking-widest text-black border-b border-black hover:text-gray-400 hover:border-gray-400 transition-colors"
            >
              View All
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#f8f8f6] border-b border-gray-100">
                <tr>
                  {['Vehicle', 'Brand', 'Price', 'Category', 'Status'].map(h => (
                    <th key={h}
                      className="text-left text-[10px] text-gray-400 font-black px-8 py-4 uppercase tracking-widest"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentCars.map((car, i) => (
                  <tr key={car._id}
                    className="border-t border-gray-50 hover:bg-[#f8f8f6] transition-colors"
                  >
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-10 bg-[#f2f2f0] overflow-hidden flex-shrink-0">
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
                          <p className="text-gray-400 text-xs font-semibold">{car.year}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-gray-500 text-xs font-bold uppercase tracking-wider">
                      {car.brand}
                    </td>
                    <td className="px-8 py-5 text-black font-black text-sm">
                      PKR {car.price.toLocaleString()}
                    </td>
                    <td className="px-8 py-5">
                      <span className="border border-gray-200 text-gray-500 text-[10px] font-black px-2.5 py-1 uppercase tracking-widest">
                        {car.category}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`text-[10px] font-black px-2.5 py-1 uppercase tracking-widest ${
                        car.inStock
                          ? 'bg-green-50 text-green-700'
                          : 'bg-red-50 text-red-600'
                      }`}>
                        {car.inStock ? 'In Stock' : 'Sold Out'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

      </div>
    </div>
  )
}

export default AdminDashboard