import { Link } from 'react-router-dom';
import { getUser, logout } from '../services/auth';

export default function Dashboard() {
    const user = getUser();
    console.log('USER:', user);


    function logoutNow() {
        logout();
        window.location.href = '/';
    }

    return (
        <div style={{ maxWidth: 900, margin: '30px auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>AutoSerwis – Panel</h2>
                <div>
                    {user ? (
                        <>
              <span style={{ marginRight: 10 }}>
                {user.firstName} {user.lastName} ({user.role})
              </span>
                            <button onClick={logoutNow}>Wyloguj</button>
                        </>
                    ) : (
                        <Link to="/login">Zaloguj</Link>
                    )}
                </div>
            </div>

            <hr />

            {!user && (
                <p>Zaloguj się, aby korzystać z systemu.</p>
            )}

            {user?.role === 'Customer' && (
                <>
                    <h3>Panel klienta</h3>
                    <ul>
                        <li><Link to="/my/vehicles">Moje pojazdy</Link></li>
                        <li><Link to="/my/vehicles/add">Dodaj pojazd</Link></li>
                        <li><Link to="/my/workorders">Moje zlecenia</Link></li>
                    </ul>
                </>
            )}

            {user?.role === 'Mechanic' && (
                <>
                    <h3>Panel mechanika</h3>
                    <ul>
                        <li><Link to="/vehicles">Wszystkie pojazdy</Link></li>
                        <li><Link to="/vehicles/add">Dodaj pojazd</Link></li>
                        <li><Link to="/workorders">Zlecenia</Link></li>
                        <li><Link to="/workorders/add">Utwórz zlecenie</Link></li>
                        <li><Link to="/assignments/add">Przydziel mechanika do zlecenia</Link></li>
                        <li><Link to="/workorders/update">Aktualizuj zlecenie</Link></li>
                    </ul>
                </>
            )}

            {user?.role === 'Admin' && (
                <>
                    <h3>Panel administratora</h3>
                    <ul>
                        <li><Link to="/vehicles">Wszystkie pojazdy</Link></li>
                        <li><Link to="/vehicles/add">Dodaj pojazd</Link></li>
                        <li><Link to="/workorders">Zlecenia</Link></li>
                        <li><Link to="/workorders/add">Utwórz zlecenie</Link></li>
                        <li><Link to="/assignments/add">Przydziel mechanika</Link></li>
                        <li><Link to="/workorders/update">Aktualizuj zlecenie</Link></li>
                        <li><Link to="/admin/users">Lista użytkowników</Link></li>
                        <li><Link to="/admin/users/add">Dodaj użytkownika (dowolna rola)</Link></li>
                    </ul>
                </>
            )}
        </div>
    );
}
