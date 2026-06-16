import { useLocation, Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.jsx'
import { ROUTES } from '../constants/routes.js'
import Loader from '../components/common/Loader.jsx'

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return <Loader message="Verifying session..." />
  }

  if (!user) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location }} />
  }

  return children
}

export default ProtectedRoute;
