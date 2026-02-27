import { Navigate } from 'react-router';
import { useSelector } from 'react-redux';

export default function PrivateRoute({ children }) {
  const { token } = useSelector((state) => state.auth);
  return token ? children : <Navigate to="/login" />;
}
