import { useEffect, useState } from 'react';
import { apiGet,apiDelete } from '../services/api';

async function onDelete(id) {
    if (!confirm(`Usunąć pojazd ID=${id}?`)) return;
    try {
        await apiDelete(`/vehicles/${id}`);
        load(); // funkcja pobierająca listę
    } catch (err) {
        setError(String(err.message));
    }
}
export default function Vehicles() {
    const [vehicles, setVehicles] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        apiGet('/vehicles')
            .then(setVehicles)
            .catch(() => setError('Nie udało się pobrać pojazdów'));
    }, []);

    return (
        <div style={{ maxWidth: 900, margin: '30px auto' }}>
            <h2>Pojazdy</h2>
            {error && <p style={{ color: 'crimson' }}>{error}</p>}

            <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Marka</th>
                    <th>Model</th>
                    <th>Rejestracja</th>
                    <th>Rok</th>
                    <th>Przebieg</th>
                </tr>
                </thead>
                <tbody>
                {vehicles.map(v => (
                    <tr key={v.Id}>
                        <td>{v.Id}</td>
                        <td>{v.Brand}</td>
                        <td>{v.Model}</td>
                        <td>{v.PlateNumber}</td>
                        <td>{v.Year}</td>
                        <td>{v.Mileage}</td>
                        <td><button onClick={() => onDelete(v.Id)}>Usuń</button></td>

                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
