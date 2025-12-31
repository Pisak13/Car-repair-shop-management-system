import { Link, Outlet, useNavigate } from 'react-router-dom';
import { getUser, logout } from '../services/auth';

export default function AppLayout() {
    const user = getUser();
    const nav = useNavigate();

    function logoutNow() {
        logout();
        nav('/'); // bez przeładowania
    }

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            {/* Sidebar */}
            <aside style={{ width: 260, borderRight: '1px solid #ddd', padding: 16 }}>
                <h3 style={{ marginTop: 0 }}>AutoSerwis</h3>

                {user ? (
                    <>
                        <p style={{ marginTop: 0 }}>
                            <b>{user.firstName} {user.lastName}</b><br />
                            <small>{user.role}</small>
                        </p>

                        {/* Menu zależne od roli */}
                        {user.role === 'Customer' && (
                            <ul>
                                <li><Link to="/dashboard">Dashboard</Link></li>
                                <li><Link to="/my/vehicles">Moje pojazdy</Link></li>
                                <li><Link to="/my/vehicles/add">Dodaj pojazd</Link></li>
                                <li><Link to="/my/workorders">Moje zlecenia</Link></li>
                            </ul>
                        )}

                        {user.role === 'Mechanic' && (
                            <ul>
                                <li><Link to="/dashboard">Dashboard</Link></li>
                                <li><Link to="/vehicles">Pojazdy</Link></li>
                                <li><Link to="/vehicles/add">Dodaj pojazd</Link></li>
                                <li><Link to="/workorders">Zlecenia</Link></li>
                                <li><Link to="/workorders/add">Utwórz zlecenie</Link></li>
                                <li><Link to="/workorders/update">Aktualizuj zlecenie</Link></li>
                                <li><Link to="/assignments/add">Przydziel mechanika</Link></li>
                            </ul>
                        )}

                        {user.role === 'Admin' && (
                            <ul>
                                <li><Link to="/dashboard">Dashboard</Link></li>
                                <li><Link to="/vehicles">Pojazdy</Link></li>
                                <li><Link to="/vehicles/add">Dodaj pojazd</Link></li>
                                <li><Link to="/workorders">Zlecenia</Link></li>
                                <li><Link to="/workorders/add">Utwórz zlecenie</Link></li>
                                <li><Link to="/workorders/update">Aktualizuj zlecenie</Link></li>
                                <li><Link to="/assignments/add">Przydziel mechanika</Link></li>
                                <li><Link to="/admin/users">Użytkownicy</Link></li>
                                <li><Link to="/admin/users/add">Dodaj użytkownika</Link></li>
                            </ul>
                        )}

                        <button onClick={logoutNow} style={{ marginTop: 12 }}>Wyloguj</button>
                    </>
                ) : (
                    <ul>
                        <li><Link to="/">Login</Link></li>
                        <li><Link to="/register">Rejestracja</Link></li>
                    </ul>
                )}
            </aside>

            {/* Content */}
            <main style={{ flex: 1, padding: 20 }}>
                <Outlet />
            </main>
        </div>
    );
}
