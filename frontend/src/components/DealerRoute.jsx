import { useAuth } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'

const DealerRoute = ({ children }) => {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" />
  if (user.role !== 'dealer' && user.role !== 'admin') {
    return <Navigate to="/" />
  }
  return children
}

export default DealerRoute