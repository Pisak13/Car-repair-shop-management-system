import { useEffect, useState } from 'react';
import { apiGet } from '../services/api';
import { getUser } from '../services/auth';
import { Link } from 'react-router-dom';

export default function MyVehicles() {
    const user = getUser();
    const [vehicles, setVehicles] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user) return;

        apiGet(`/owners/${user.id}/vehicles`)
            .then(setVehicles)
            .catch(err => setError(String(err.message)));
    }, [user]);

    return (
        <div style={{ maxWidth: 900, margin: '30px auto' }}>
            <h2>Moje pojazdy</h2>
            <div style={{ marginBottom: 12 }}>
                <Link to="/my/vehicles/add">+ Dodaj pojazd</Link>
            </div>

            {error && <p style={{ color: 'crimson' }}>{error}</p>}

            <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Marka</th>
                    <th>Model</th>
                    <th>Rok</th>
                    <th>Przebieg</th>
                    <th>Rejestracja</th>
                    <th>VIN</th>
                </tr>
                </thead>
                <tbody>
                {vehicles.map(v => (
                    <tr key={v.Id}>
                        <td>{v.Id}</td>
                        <td>{v.Brand}</td>
                        <td>{v.Model}</td>
                        <td>{v.Year}</td>
                        <td>{v.Mileage}</td>
                        <td>{v.PlateNumber}</td>
                        <td>{v.VIN}</td>
                    </tr>
                ))}
                {vehicles.length === 0 && (
                    <tr>
                        <td colSpan="7" style={{ textAlign: 'center' }}>Brak pojazdów</td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    );
}
