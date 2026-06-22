import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from '../utils/axios'
import CarCard from '../components/CarCard'
import Loader from '../components/Loader'
 const features = [
  {
    num: '01', title: 'Verified Quality',
    desc: '150-point inspection on every vehicle before listing on our platform.',
    image: 'https://dcdws.blob.core.windows.net/dws-3167230-44249-media/sites/44249/2023/01/x1.What-is-a-150-point-Inspection-768x403.jpg.pagespeed.ic_.FcZCsq2dPG-min.jpg'  // apni image path
  },
  {
    num: '02', title: 'Best Price Guarantee',
    desc: 'Most competitive prices in Pakistan. No hidden charges, ever.',
    image: 'https://s3-caradvisers-prod.s3.me-central-1.amazonaws.com/blogs/1767848308170_J1111.webp'
  },
  {
    num: '03', title: 'Trusted Dealer',
    desc: '15+ years of excellence. Over 5,000 satisfied customers across Pakistan.',
    image: 'https://img.freepik.com/free-photo/young-couple-talking-sales-person-car-showroom_1303-15133.jpg?semt=ais_hybrid&w=740&q=80'
  },
  {
    num: '04', title: 'Test Drive',
    desc: 'Book a test drive at your convenience. Experience before you buy.',
    image: 'https://media.istockphoto.com/id/1308805002/photo/driver-driving-a-car-on-asphalt-road-in-summer-day-at-park.jpg?s=612x612&w=0&k=20&c=qjFteRdujbLr76Fopn76TthT9NaY8Oe0drRO8WLamhw='
  },
  {
    num: '05', title: 'Easy Documentation',
    desc: 'Hassle-free paperwork. We handle all transfer documents for you.',
    image: 'https://img.freepik.com/free-photo/businessman-businesswoman-holding-documents-hands_23-2147972825.jpg?semt=ais_hybrid&w=740&q=80'
  },
  {
    num: '06', title: 'After-Sale Service',
    desc: 'Free service checkup for 6 months after purchase. We care.',
    image: 'https://www.shutterstock.com/image-photo/auto-check-car-service-shop-600nw-2486269071.jpg'
  },
]

const Home = () => {
  const [featuredCars, setFeaturedCars] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('/cars/featured')
      .then(res => setFeaturedCars(res.data))
      .finally(() => setLoading(false))
  }, [])


  return (
    <div className="bg-white pt-[72px]">

      {/* ═══ HERO ═══ */}
      <section className="relative h-screen min-h-[700px] flex items-end bg-[#f2f2f0] overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <span className="text-[22vw] font-black text-black/[0.04] select-none leading-none tracking-tighter">
            AUTOELITE
          </span>
        </div>

        <div className="relative z-10 w-full max-w-screen-xl mx-auto px-6 lg:px-10 pb-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="tag">Pakistan's Premier Showroom</span>
              <h1 className="text-[64px] md:text-[88px] font-black text-black leading-[0.92] tracking-tighter mb-8">
                Drive<br />
                <span className="text-gray-300">Your</span><br />
                Dream.
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed mb-10 max-w-md font-light">
                Pakistan's finest collection of premium vehicles. Carefully curated for those who demand excellence.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/cars" className="btn-primary">
                  Explore Collection
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
                <Link to="/register" className="btn-outline">
                  Book Test Drive
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="mt-16 flex gap-16 border-t border-gray-200 pt-8">
            {[
              { num: '500+', label: 'Vehicles Available' },
              { num: '10+', label: 'Premium Brands' },
              { num: '5,000+', label: 'Satisfied Clients' },
              { num: '15 Yrs', label: 'Of Excellence' },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                <div className="text-3xl font-black text-black">{s.num}</div>
                <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider mt-1">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ MARQUEE ═══ */}
      <div className="bg-black py-4 overflow-hidden">
        <div className="flex gap-20 whitespace-nowrap"
          style={{ animation: 'marquee 25s linear infinite' }}>
          {['TOYOTA', 'HONDA', 'SUZUKI', 'KIA', 'MG', 'CHANGAN', 'HYUNDAI', 'BMW', 'MERCEDES',
            'TOYOTA', 'HONDA', 'SUZUKI', 'KIA', 'MG', 'CHANGAN', 'HYUNDAI', 'BMW', 'MERCEDES',
            'TOYOTA', 'HONDA', 'SUZUKI', 'KIA', 'MG', 'CHANGAN', 'HYUNDAI', 'BMW', 'MERCEDES',
          ].map((b, i) => (
            <span key={i} className="text-white/30 text-sm font-black tracking-[0.2em]">
              {b} &nbsp;&nbsp; /
            </span>
          ))}
        </div>
      </div>
      <style>{`@keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }`}</style>

      {/* ═══ FEATURED CARS ═══ */}
      <section className="section-pad">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-16"
          >
            <div>
              <span className="tag">Hand-Picked Collection</span>
              <div className="divider" />
              <h2 className="text-5xl font-black text-black tracking-tighter">
                Featured Vehicles
              </h2>
            </div>
            <Link to="/cars"
              className="hidden md:flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-black border-b-2 border-black pb-0.5 hover:text-gray-500 hover:border-gray-500 transition-colors"
            >
              View All
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </motion.div>

          {loading ? <Loader /> : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCars.map((car, i) => (
                <motion.div
                  key={car._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <CarCard car={car} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ═══ CATEGORIES ═══ */}
      <section className="bg-[#f8f8f6] section-pad">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="tag">Browse By Type</span>
            <div className="divider" />
            <h2 className="text-5xl font-black text-black tracking-tighter">
              Vehicle Categories
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { name: 'Sedan', desc: 'Classic & Elegant' },
              { name: 'SUV', desc: 'Power & Space' },
              { name: 'Hatchback', desc: 'Compact & Smart' },
              { name: 'Luxury', desc: 'Premium Class' },
              { name: 'Sports', desc: 'Speed & Style' },
            ].map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <Link to={`/cars?category=${cat.name}`}
                  className="block bg-white border border-gray-200 hover:border-black p-8 text-center group transition-all duration-300 card-hover"
                >
                  <h3 className="text-black font-black text-base uppercase tracking-wider mb-2">
                    {cat.name}
                  </h3>
                  <p className="text-gray-400 text-xs font-medium">{cat.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ BRANDS ═══ */}
      <section className="section-pad">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="tag">Authorised Partners</span>
            <div className="divider mx-auto" />
            <h2 className="text-5xl font-black text-black tracking-tighter">
              Top Brands
            </h2>
          </motion.div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-px bg-gray-200">
            {['Toyota', 'Honda', 'Suzuki', 'Kia', 'MG', 'Changan'].map((brand, i) => (
              <motion.div
                key={brand}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link to={`/cars?brand=${brand}`}
                  className="bg-white flex flex-col items-center justify-center py-10 px-4 hover:bg-black group transition-all duration-300"
                >
                  <span className="text-black group-hover:text-white font-black text-sm uppercase tracking-widest transition-colors">
                    {brand}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ WHY US ═══ */}
      
<section className="bg-black section-pad">
  <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-16"
    >
      <span className="tag text-gray-500">Why AutoElite</span>
      <div className="w-12 h-0.5 bg-white my-4" />
      <h2 className="text-5xl font-black text-white tracking-tighter">The Difference</h2>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
      {features.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06 }}
          className="relative overflow-hidden aspect-[4/3] group"
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url(${item.image})` }}
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/10 group-hover:from-black/[0.97] transition-all duration-300" />

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-7">
            <span className="text-white/20 font-black text-4xl group-hover:text-white/30 transition-colors block mb-3">
              {item.num}
            </span>
            <h3 className="text-white font-black text-sm uppercase tracking-wider mb-2">
              {item.title}
            </h3>
            <p className="text-white/60 text-xs leading-relaxed font-light">
              {item.desc}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>

      {/* ═══ CTA ═══ */}
      <section className="section-pad">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#f8f8f6] border border-gray-200 p-20 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-[15vw] font-black text-black/[0.03] select-none leading-none">
                DRIVE
              </span>
            </div>
            <div className="relative z-10">
              <span className="tag">Get Started Today</span>
              <h2 className="text-6xl font-black text-black tracking-tighter mb-6">
                Find Your<br />Perfect Car.
              </h2>
              <p className="text-gray-400 text-lg mb-10 max-w-md mx-auto font-light">
                Join thousands of satisfied customers who found their dream vehicle at AutoElite.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link to="/cars" className="btn-primary">
                  Browse Vehicles
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
                <Link to="/register" className="btn-outline">
                  Create Account
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}

export default Home