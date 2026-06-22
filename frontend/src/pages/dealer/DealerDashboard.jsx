import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from '../../utils/axios'
import { useAuth } from '../../context/AuthContext'

const DealerDashboard = () => {
  const { user } = useAuth()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [updatingId, setUpdatingId] = useState(null) // loading state for buttons

  useEffect(() => {
    axios.get('/bookings/dealer')
      .then(res => {
        console.log('Bookings loaded:', res.data)
        setBookings(res.data)
      })
      .catch(err => console.log('Bookings error:', err.response?.data))
      .finally(() => setLoading(false))
  }, [])

  const updateStatus = async (id, status) => {
    setUpdatingId(id + status) // disable button while loading
    try {
      const { data } = await axios.put(`/bookings/${id}/status`, { status })
      console.log('Updated response:', data)

      // backend chahe kuch bhi return kare, status locally update ho jaega
      setBookings(prev =>
        prev.map(b =>
          b._id === id
            ? { ...b, status: data?.status || data?.booking?.status || status }
            : b
        )
      )
    } catch (err) {
      console.log('Update error:', err.response?.data)
      alert('Status update failed: ' + (err.response?.data?.message || 'Unknown error'))
    } finally {
      setUpdatingId(null)
    }
  }

  const typeConfig = {
    test_drive: { label: 'Test Drive', color: 'bg-blue-50 text-blue-700 border border-blue-200' },
    enquiry:    { label: 'Enquiry',    color: 'bg-purple-50 text-purple-700 border border-purple-200' },
    purchase:   { label: 'Purchase',   color: 'bg-green-50 text-green-700 border border-green-200' },
  }

  const statusConfig = {
    pending:   { color: 'bg-yellow-50 text-yellow-700 border border-yellow-200', label: 'Pending' },
    confirmed: { color: 'bg-green-50 text-green-700 border border-green-200',   label: 'Confirmed' },
    cancelled: { color: 'bg-red-50 text-red-600 border border-red-200',         label: 'Cancelled' },
  }

  const stats = {
    total:     bookings.length,
    pending:   bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    testDrive: bookings.filter(b => b.type === 'test_drive').length,
    purchase:  bookings.filter(b => b.type === 'purchase').length,
    enquiry:   bookings.filter(b => b.type === 'enquiry').length,
  }

  const filtered = filter === 'all'
    ? bookings
    : bookings.filter(b => b.status === filter)

  if (loading) return (
    <div className="bg-[#f8f8f6] min-h-screen pt-[72px] flex items-center justify-center">
      <p className="text-gray-400 font-black text-sm uppercase tracking-widest">Loading...</p>
    </div>
  )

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
            <span className="tag">Dealer Panel</span>
            <div className="divider" />
            <h1 className="text-5xl font-black text-black tracking-tighter">
              Welcome, {user?.name?.split(' ')[0]}
            </h1>
            <p className="text-gray-400 font-semibold mt-2 text-sm uppercase tracking-widest">
              Manage your bookings and enquiries
            </p>
          </div>
          <Link to="/cars" className="btn-outline py-3 px-6 text-sm">
            View Showroom
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200 mb-10">
          {[
            { label: 'Total Requests', value: stats.total,     sub: 'All time' },
            { label: 'Pending',        value: stats.pending,   sub: 'Need attention' },
            { label: 'Confirmed',      value: stats.confirmed, sub: 'Completed' },
            { label: 'Test Drives',    value: stats.testDrive, sub: 'Drive bookings' },
            { label: 'Purchases',      value: stats.purchase,  sub: 'Buy requests' },
            { label: 'Enquiries',      value: stats.enquiry,   sub: 'Contact requests' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="bg-white p-8"
            >
              <div className="text-5xl font-black text-black tracking-tighter mb-2">{stat.value}</div>
              <div className="text-black font-black text-sm uppercase tracking-widest mb-1">{stat.label}</div>
              <div className="text-gray-400 text-xs font-medium">{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Pending Alert */}
        {stats.pending > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="border-l-4 border-yellow-400 bg-yellow-50 px-6 py-4 mb-8 flex items-center justify-between"
          >
            <div>
              <p className="text-yellow-800 font-black text-sm uppercase tracking-wider">
                {stats.pending} Pending Request{stats.pending > 1 ? 's' : ''}
              </p>
              <p className="text-yellow-600 text-xs font-medium mt-0.5">Please respond within 24 hours</p>
            </div>
            <button
              onClick={() => setFilter('pending')}
              className="text-yellow-800 text-[10px] font-black uppercase tracking-widest border border-yellow-300 px-4 py-2 hover:bg-yellow-400 transition-colors"
            >
              View Pending
            </button>
          </motion.div>
        )}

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

        {/* Bookings Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white border border-gray-200"
        >
          <div className="px-8 py-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-black font-black text-sm uppercase tracking-widest">All Bookings</h2>
            <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">
              {filtered.length} results
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#f8f8f6] border-b border-gray-100">
                <tr>
                  {['Customer', 'Vehicle', 'Type', 'Date', 'Message', 'Status', 'Action'].map(h => (
                    <th key={h} className="text-left text-[10px] text-gray-400 font-black px-6 py-4 uppercase tracking-widest">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((b, i) => (
                  <motion.tr
                    key={b._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className={`border-t border-gray-50 transition-colors ${
                      b.status === 'pending' ? 'hover:bg-yellow-50/40' : 'hover:bg-[#f8f8f6]'
                    }`}
                  >
                    {/* Customer */}
                    <td className="px-6 py-5">
                      <p className="text-black font-black text-sm">{b.name}</p>
                      <p className="text-gray-400 text-xs font-medium mt-0.5">{b.phone}</p>
                      <p className="text-gray-400 text-xs">{b.email}</p>
                    </td>

                    {/* Vehicle */}
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-9 bg-[#f2f2f0] overflow-hidden flex-shrink-0">
                          {b.car?.images?.length > 0 ? (
                            <img src={`http://localhost:5000/uploads/${b.car.images[0]}`} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5">
                                <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h2l2-3h6l2 3h2a2 2 0 012 2v6a2 2 0 01-2 2h-2"/>
                              </svg>
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="text-black font-bold text-sm">{b.car?.name || 'N/A'}</p>
                          <p className="text-gray-400 text-xs font-medium">PKR {b.car?.price?.toLocaleString()}</p>
                        </div>
                      </div>
                    </td>

                    {/* Type */}
                    <td className="px-6 py-5">
                      <span className={`text-[10px] font-black px-2.5 py-1 uppercase tracking-widest ${typeConfig[b.type]?.color}`}>
                        {typeConfig[b.type]?.label}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="px-6 py-5">
                      <p className="text-black text-sm font-semibold">{b.preferredDate || '—'}</p>
                      <p className="text-gray-400 text-xs">{new Date(b.createdAt).toLocaleDateString()}</p>
                    </td>

                    {/* Message */}
                    <td className="px-6 py-5 max-w-[180px]">
                      <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 font-medium">
                        {b.message || '—'}
                      </p>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-5">
                      <span className={`text-[10px] font-black px-2.5 py-1 uppercase tracking-widest ${statusConfig[b.status]?.color}`}>
                        {statusConfig[b.status]?.label}
                      </span>
                    </td>

                    {/* Action */}
                    <td className="px-6 py-5">
                      {b.status === 'pending' ? (
                        <div className="flex flex-col gap-2">
                          <button
                            onClick={() => updateStatus(b._id, 'confirmed')}
                            disabled={updatingId === b._id + 'confirmed'}
                            className="bg-black text-white text-[10px] font-black px-3 py-2 uppercase tracking-widest hover:bg-gray-700 transition-colors whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {updatingId === b._id + 'confirmed' ? '...' : 'Confirm'}
                          </button>
                          <button
                            onClick={() => updateStatus(b._id, 'cancelled')}
                            disabled={updatingId === b._id + 'cancelled'}
                            className="border border-red-200 text-red-500 hover:bg-red-500 hover:text-white text-[10px] font-black px-3 py-2 uppercase tracking-widest transition-all whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {updatingId === b._id + 'cancelled' ? '...' : 'Cancel'}
                          </button>
                        </div>
                      ) : (
                        <span className="text-gray-300 text-[10px] font-black uppercase tracking-widest">Closed</span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>

            {filtered.length === 0 && (
              <div className="text-center py-20">
                <div className="w-12 h-12 border-2 border-gray-100 flex items-center justify-center mx-auto mb-4">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="1.5">
                    <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
                    <rect x="9" y="3" width="6" height="4" rx="1"/>
                  </svg>
                </div>
                <p className="text-black font-black text-lg tracking-tight mb-2">No Bookings Found</p>
                <p className="text-gray-400 text-sm font-medium">
                  {filter === 'all' ? 'No booking requests received yet' : `No ${filter} bookings found`}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default DealerDashboard