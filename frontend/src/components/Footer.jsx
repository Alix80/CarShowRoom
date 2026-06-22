import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-black text-white">

      {/* Main */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <span className="text-[22px] font-black tracking-tighter">
                AUTO<span className="text-gray-500">ELITE</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs font-light mb-8">
              Pakistan's most trusted premium car showroom. Bringing you the finest vehicles with unmatched service since 2009.
            </p>
            <div className="flex gap-3">
              {['FB', 'IG', 'WA'].map(s => (
                <div key={s}
                  className="w-9 h-9 border border-white/10 hover:border-white/40 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <span className="text-gray-500 text-[10px] font-black">{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-black text-[11px] tracking-[0.2em] uppercase mb-6">
              Navigation
            </h4>
            <div className="flex flex-col gap-4">
              {[
                { label: 'Home', path: '/' },
                { label: 'All Vehicles', path: '/cars' },
                { label: 'Login', path: '/login' },
                { label: 'Register', path: '/register' },
              ].map(link => (
                <Link key={link.path} to={link.path}
                  className="text-gray-500 hover:text-white text-sm font-medium transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-black text-[11px] tracking-[0.2em] uppercase mb-6">
              Contact
            </h4>
            <div className="flex flex-col gap-4">
              {[
                { label: 'Location', val: 'Karachi, Pakistan' },
                { label: 'Phone', val: '+92 300 1234567' },
                { label: 'Email', val: 'info@autoelite.pk' },
                { label: 'Hours', val: 'Mon–Sat, 9AM–7PM' },
              ].map((item, i) => (
                <div key={i}>
                  <p className="text-gray-600 text-[9px] font-bold uppercase tracking-widest mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-gray-400 text-sm font-medium">{item.val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs font-medium">
            © 2024 AutoElite. All Rights Reserved.
          </p>
          <p className="text-gray-700 text-xs font-medium">
            Built with precision in Pakistan
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer