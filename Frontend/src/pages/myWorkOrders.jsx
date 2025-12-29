import { useEffect, useState } from 'react';
import { apiGet } from '../services/api';
import { getUser } from '../services/auth';

export default function MyWorkOrders() {
    const user = getUser();
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user) return;

        apiGet(`/customers/${user.id}/workorders`)
            .then(setOrders)
            .catch(err => setError(String(err.message)));
    }, [user]);

    return (
        <div style={{ maxWidth: 900, margin: '30px auto' }}>
            <h2>Moje zlecenia</h2>

            {error && <p style={{ color: 'crimson' }}>{error}</p>}

            <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Data</th>
                    <th>Status</th>
                    <th>Pojazd</th>
                    <th>Opis</th>
                    <th>Szac.</th>
                    <th>Final</th>
                </tr>
                </thead>
                <tbody>
                {orders.map(o => (
                    <tr key={o.Id}>
                        <td>{o.Id}</td>
                        <td>{new Date(o.CreatedAt).toLocaleString()}</td>
                        <td>{o.Status}</td>
                        <td>{o.Brand} {o.Model} ({o.PlateNumber})</td>
                        <td>{o.Description ?? '-'}</td>
                        <td>{o.EstimatedCost ?? '-'}</td>
                        <td>{o.FinalCost ?? '-'}</td>
                    </tr>
                ))}
                {orders.length === 0 && (
                    <tr>
                        <td colSpan="7" style={{ textAlign: 'center' }}>Brak zleceń</td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    );
}
