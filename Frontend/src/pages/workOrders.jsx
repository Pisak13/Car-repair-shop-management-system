import { useEffect, useState } from 'react';
import { apiGet } from '../services/api';

export default function WorkOrders() {
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        apiGet('/workorders')
            .then(setOrders)
            .catch(() => setError('Nie udało się pobrać zleceń'));
    }, []);

    return (
        <div>
            <h2>Zlecenia</h2>
            {error && <p style={{ color: 'crimson' }}>{error}</p>}

            <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Status</th>
                    <th>Pojazd</th>
                    <th>Rejestracja</th>
                    <th>Szac.</th>
                    <th>Final</th>
                </tr>
                </thead>
                <tbody>
                {orders.map(o => (
                    <tr key={o.Id}>
                        <td>{o.Id}</td>
                        <td>{o.Status}</td>
                        <td>{o.Brand} {o.Model}</td>
                        <td>{o.PlateNumber}</td>
                        <td>{o.EstimatedCost ?? '-'}</td>
                        <td>{o.FinalCost ?? '-'}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
