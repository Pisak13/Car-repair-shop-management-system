import { useEffect, useState } from 'react';
import { apiDelete, apiGet } from '../services/api';

export default function UsersList() {
    const [users, setUsers] = useState([]);
    const [error, setError] = useState('');

    function load() {
        apiGet('/users')
            .then(setUsers)
            .catch(err => setError(String(err.message)));
    }

    useEffect(() => {
        load();
    }, []);

    async function onDelete(id) {
        setError('');
        if (!confirm(`Na pewno usunąć użytkownika ID=${id}?`)) return;

        try {
            await apiDelete(`/users/${id}`);
            load(); // odśwież listę
        } catch (err) {
            setError(String(err.message));
        }
    }

    return (
        <div style={{ maxWidth: 900, margin: '30px auto' }}>
            <h2>Użytkownicy</h2>

            {error && <p style={{ color: 'crimson' }}>{error}</p>}

            <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Rola</th>
                    <th>Email</th>
                    <th>Imię</th>
                    <th>Nazwisko</th>
                    <th>Telefon</th>
                    <th>Akcje</th>
                </tr>
                </thead>
                <tbody>
                {users.map(u => (
                    <tr key={u.Id}>
                        <td>{u.Id}</td>
                        <td>{u.Role}</td>
                        <td>{u.Email}</td>
                        <td>{u.FirstName}</td>
                        <td>{u.LastName}</td>
                        <td>{u.Phone ?? '-'}</td>
                        <td>
                            <button onClick={() => onDelete(u.Id)}>Usuń</button>
                        </td>
                    </tr>
                ))}
                {users.length === 0 && (
                    <tr>
                        <td colSpan="7" style={{ textAlign: 'center' }}>Brak użytkowników</td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    );
}
