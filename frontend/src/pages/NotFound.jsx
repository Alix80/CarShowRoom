import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center text-center px-4">
      <div>
        <div className="text-8xl mb-4">🚗</div>
        <h1 className="text-6xl font-bold text-yellow-400 mb-4">404</h1>
        <p className="text-white text-xl mb-2">Page Not Found</p>
        <p className="text-gray-400 mb-8">Yeh page exist nahi karta!</p>
        <Link
          to="/"
          className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-8 py-3 rounded-xl transition"
        >
          Go Home
        </Link>
      </div>
    </div>
  )
}

export default NotFound