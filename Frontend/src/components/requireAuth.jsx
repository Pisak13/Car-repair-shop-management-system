import { Navigate } from 'react-router-dom';
import { getUser } from '../services/auth';

export default function RequireAuth({ children }) {
    const user = getUser();
    if (!user) return <Navigate to="/" replace />;
    return children;
}
