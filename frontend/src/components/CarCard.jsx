import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const CarCard = ({ car }) => {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.3 }}>
      <Link to={`/cars/${car._id}`} className="block group">
        <div className="bg-white border border-gray-200 hover:border-black transition-all duration-300 overflow-hidden">

          {/* Image */}
          <div className="relative h-56 bg-[#f2f2f0] overflow-hidden">
            {car.images?.length > 0 ? (
              <img
                src={`http://localhost:5000/uploads/${car.images[0]}`}
                alt={car.name}
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center">
                <div className="w-16 h-16 border-2 border-gray-300 flex items-center justify-center mb-3">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5">
                    <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h2l2-3h6l2 3h2a2 2 0 012 2v6a2 2 0 01-2 2h-2"/>
                    <circle cx="7.5" cy="17.5" r="2.5"/>
                    <circle cx="16.5" cy="17.5" r="2.5"/>
                  </svg>
                </div>
                <span className="text-gray-300 text-xs font-semibold uppercase tracking-widest">{car.brand}</span>
              </div>
            )}

            {/* Badges */}
            <div className="absolute top-0 left-0 flex flex-col">
              {car.isFeatured && (
                <span className="bg-black text-white text-[10px] font-black px-3 py-1.5 uppercase tracking-widest">
                  Featured
                </span>
              )}
              {!car.inStock && (
                <span className="bg-red-600 text-white text-[10px] font-black px-3 py-1.5 uppercase tracking-widest">
                  Sold Out
                </span>
              )}
            </div>

            <div className="absolute top-3 right-3">
              <span className="bg-white text-black text-[10px] font-black px-2.5 py-1 uppercase tracking-widest border border-gray-200">
                {car.category}
              </span>
            </div>
          </div>

          {/* Info */}
          <div className="p-6">
            <div className="mb-4">
              <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                {car.brand} · {car.year}
              </span>
              <h3 className="text-black font-black text-xl mt-1 tracking-tight group-hover:text-gray-600 transition-colors leading-tight">
                {car.name}
              </h3>
            </div>

            {/* Specs */}
            <div className="flex gap-4 mb-6 pb-6 border-b border-gray-100">
              {[
                { label: 'Fuel', val: car.fuelType },
                { label: 'Trans.', val: car.transmission },
                { label: 'Color', val: car.color },
              ].map((s, i) => (
                <div key={i}>
                  <p className="text-gray-300 text-[9px] font-bold uppercase tracking-widest mb-0.5">{s.label}</p>
                  <p className="text-black text-xs font-bold">{s.val}</p>
                </div>
              ))}
            </div>

            {/* Price + CTA */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-300 text-[9px] font-bold uppercase tracking-widest mb-0.5">Price</p>
                <p className="text-black font-black text-2xl tracking-tight">
                  PKR {(car.price / 100000).toFixed(1)}L
                </p>
              </div>
              <div className="flex items-center gap-2 text-black group-hover:gap-4 transition-all duration-300">
                <span className="text-[11px] font-bold uppercase tracking-widest">View</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default CarCard