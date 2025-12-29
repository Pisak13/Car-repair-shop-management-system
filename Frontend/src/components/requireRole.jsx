import { Navigate } from 'react-router-dom';
import { getUser } from '../services/auth';

export default function RequireRole({ allowed, children }) {
    const user = getUser();
    if (!user) return <Navigate to="/" replace />;
    if (!allowed.includes(user.role)) return <Navigate to="/dashboard" replace />;
    return children;
}
