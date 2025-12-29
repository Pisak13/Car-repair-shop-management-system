import { useState } from 'react';
import { apiPost } from '../services/api';
import { getUser } from '../services/auth';
import { useNavigate } from 'react-router-dom';

export default function AddWorkOrder() {
    const user = getUser();
    const nav = useNavigate();

    const [customerUserId, setCustomerUserId] = useState('');
    const [vehicleId, setVehicleId] = useState('');
    const [statusId, setStatusId] = useState('1'); // draft
    const [description, setDescription] = useState('');
    const [estimatedCost, setEstimatedCost] = useState('');
    const [error, setError] = useState('');

    async function onSubmit(e) {
        e.preventDefault();
        setError('');

        // Prosta blokada roli (na start)
        if (!user || (user.role !== 'Mechanic' && user.role !== 'Admin')) {
            setError('Tylko mechanik/admin może dodać zlecenie');
            return;
        }

        try {
            await apiPost('/workorders', {
                customerUserId: Number(customerUserId),
                vehicleId: Number(vehicleId),
                statusId: Number(statusId),
                description,
                estimatedCost: estimatedCost ? Number(estimatedCost) : null
            });

            nav('/workorders');
        } catch (err) {
            setError('Nie udało się dodać zlecenia (sprawdź ID klienta i pojazdu)');
        }
    }

    return (
        <div style={{ maxWidth: 520, margin: '30px auto' }}>
            <h2>Dodaj zlecenie (mechanik)</h2>

            <form onSubmit={onSubmit}>
                <div>
                    <label>ID klienta (User)</label>
                    <input value={customerUserId} onChange={e => setCustomerUserId(e.target.value)} style={{ width: '100%' }} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>ID pojazdu (Vehicle)</label>
                    <input value={vehicleId} onChange={e => setVehicleId(e.target.value)} style={{ width: '100%' }} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>StatusId</label>
                    <select value={statusId} onChange={e => setStatusId(e.target.value)} style={{ width: '100%' }}>
                        <option value="1">draft</option>
                        <option value="2">awaitingapproval</option>
                        <option value="3">approved</option>
                        <option value="4">inprogress</option>
                        <option value="5">completed</option>
                        <option value="6">cancelled</option>
                    </select>
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>Opis</label>
                    <textarea value={description} onChange={e => setDescription(e.target.value)} style={{ width: '100%' }} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>Szacowany koszt</label>
                    <input value={estimatedCost} onChange={e => setEstimatedCost(e.target.value)} style={{ width: '100%' }} />
                </div>

                {error && <p style={{ color: 'crimson' }}>{error}</p>}

                <button style={{ marginTop: 12 }}>Zapisz</button>
            </form>
        </div>
    );
}
