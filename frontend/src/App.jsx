import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Cars from './pages/Cars'
import CarDetail from './pages/CarDetail'
import Login from './pages/Login'
import Register from './pages/Register'
import NotFound from './pages/NotFound'
import AdminRoute from './components/AdminRoute'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminCars from './pages/admin/AdminCars'
import AdminAddCar from './pages/admin/AdminAddCar'
import AdminEditCar from './pages/admin/AdminEditCar'
import AdminBookings from './pages/admin/AdminBookings'
import DealerDashboard from './pages/dealer/DealerDashboard'
import DealerRoute from './components/DealerRoute'
function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-950">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cars" element={<Cars />} />
          <Route path="/cars/:id" element={<CarDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin" element={
            <AdminRoute><AdminDashboard /></AdminRoute>
          } />
          <Route path="/admin/cars" element={
            <AdminRoute><AdminCars /></AdminRoute>
          } />
          <Route path="/admin/cars/add" element={
            <AdminRoute><AdminAddCar /></AdminRoute>
          } />
          <Route path="/admin/cars/edit/:id" element={
            <AdminRoute><AdminEditCar /></AdminRoute>
          } />
          <Route path="/admin/bookings" element={
  <AdminRoute><AdminBookings /></AdminRoute>
} />
<Route path="/dealer" element={
  <DealerRoute><DealerDashboard /></DealerRoute>
} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App