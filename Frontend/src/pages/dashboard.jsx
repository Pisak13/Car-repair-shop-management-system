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


        </div>
    );
}
