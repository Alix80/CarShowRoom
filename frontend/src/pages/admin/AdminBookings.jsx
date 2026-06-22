import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from '../../utils/axios'

const AdminBookings = () => {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    axios.get('/bookings/all')
      .then(res => setBookings(res.data))
      .finally(() => setLoading(false))
  }, [])

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`/bookings/${id}/status`, { status })
      setBookings(bookings.map(b => b._id === id ? { ...b, status } : b))
    } catch {
      alert('Status update failed')
    }
  }

  const typeConfig = {
    test_drive: { label: 'Test Drive',  color: 'bg-blue-50 text-blue-700 border border-blue-200' },
    enquiry:    { label: 'Enquiry',     color: 'bg-purple-50 text-purple-700 border border-purple-200' },
    purchase:   { label: 'Purchase',    color: 'bg-green-50 text-green-700 border border-green-200' },
  }

  const statusConfig = {
    pending:   { color: 'bg-yellow-50 text-yellow-700 border border-yellow-200', label: 'Pending' },
    confirmed: { color: 'bg-green-50 text-green-700 border border-green-200',   label: 'Confirmed' },
    cancelled: { color: 'bg-red-50 text-red-600 border border-red-200',         label: 'Cancelled' },
  }

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter)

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
              Bookings
            </h1>
            <p className="text-gray-400 font-semibold mt-2 text-sm uppercase tracking-widest">
              {bookings.length} total requests
            </p>
          </div>
          <Link to="/admin" className="btn-outline py-3 px-6 text-sm">
            Dashboard
          </Link>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-px bg-gray-200 mb-8">
          {[
            { label: 'Pending',   value: bookings.filter(b => b.status === 'pending').length },
            { label: 'Confirmed', value: bookings.filter(b => b.status === 'confirmed').length },
            { label: 'Cancelled', value: bookings.filter(b => b.status === 'cancelled').length },
          ].map((s, i) => (
            <div key={i} className="bg-white p-6 text-center">
              <div className="text-4xl font-black text-black tracking-tighter mb-1">{s.value}</div>
              <div className="text-gray-400 text-[10px] font-black uppercase tracking-widest">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-1 mb-6 bg-white border border-gray-200 p-1 w-fit">
          {['all', 'pending', 'confirmed', 'cancelled'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-5 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === f ? 'bg-black text-white' : 'text-gray-400 hover:text-black'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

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
                  {['Customer', 'Vehicle', 'Type', 'Date', 'Status', 'Action'].map(h => (
                    <th key={h}
                      className="text-left text-[10px] text-gray-400 font-black px-6 py-4 uppercase tracking-widest"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((b, i) => (
                  <motion.tr key={b._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-t border-gray-100 hover:bg-[#f8f8f6] transition-colors"
                  >
                    <td className="px-6 py-5">
                      <p className="text-black font-black text-sm">{b.name}</p>
                      <p className="text-gray-400 text-xs font-medium mt-0.5">{b.phone}</p>
                      <p className="text-gray-400 text-xs">{b.email}</p>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-black font-bold text-sm">{b.car?.name || 'N/A'}</p>
                      <p className="text-gray-400 text-xs font-medium">
                        PKR {b.car?.price?.toLocaleString()}
                      </p>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`text-[10px] font-black px-2.5 py-1 uppercase tracking-widest ${typeConfig[b.type]?.color}`}>
                        {typeConfig[b.type]?.label}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-black text-sm font-semibold">{b.preferredDate || '—'}</p>
                      <p className="text-gray-400 text-xs">
                        {new Date(b.createdAt).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`text-[10px] font-black px-2.5 py-1 uppercase tracking-widest capitalize ${statusConfig[b.status]?.color}`}>
                        {statusConfig[b.status]?.label}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      {b.status === 'pending' ? (
                        <div className="flex gap-2">
                          <button onClick={() => updateStatus(b._id, 'confirmed')}
                            className="bg-black text-white text-[10px] font-black px-3 py-2 uppercase tracking-widest hover:bg-gray-700 transition-colors"
                          >
                            Confirm
                          </button>
                          <button onClick={() => updateStatus(b._id, 'cancelled')}
                            className="border border-red-200 text-red-500 hover:bg-red-500 hover:text-white text-[10px] font-black px-3 py-2 uppercase tracking-widest transition-all"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <span className="text-gray-300 text-[10px] font-black uppercase tracking-widest">
                          Closed
                        </span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>

            {filtered.length === 0 && (
              <div className="text-center py-20">
                <p className="text-black font-black text-lg tracking-tight mb-2">No Bookings</p>
                <p className="text-gray-400 text-sm font-medium">No requests match this filter</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AdminBookings