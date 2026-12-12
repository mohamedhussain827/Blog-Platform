import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export const Spinner = () => <div className="grid place-items-center py-20"><div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-royal" /></div>;
export const Alert = ({ type = 'error', children }) => children ? (
  <div className={`rounded-xl px-4 py-3 text-sm font-medium ${type === 'error' ? 'bg-red-50 text-red-700' : 'bg-teal-50 text-teal-700'}`}>{children}</div>) : null;
export function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <Spinner />;
  return user ? children : <Navigate to="/login" replace />;
}
