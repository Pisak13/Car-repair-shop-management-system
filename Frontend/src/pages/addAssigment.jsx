import { useEffect, useState } from 'react';
import { apiGet, apiPost } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function AddAssignment() {
    const nav = useNavigate();

    const [workOrders, setWorkOrders] = useState([]);
    const [mechanics, setMechanics] = useState([]);

    const [workOrderId, setWorkOrderId] = useState('');
    const [mechanicUserId, setMechanicUserId] = useState('');
    const [plannedHours, setPlannedHours] = useState('');

    const [error, setError] = useState('');

    useEffect(() => {
        Promise.all([
            apiGet('/workorders'),
            apiGet('/users/mechanics')
        ])
            .then(([wo, mechs]) => {
                setWorkOrders(wo);
                setMechanics(mechs);
            })
            .catch(err => setError(String(err.message)));
    }, []);

    async function onSubmit(e) {
        e.preventDefault();
        setError('');

        if (!workOrderId || !mechanicUserId) {
            setError('Wybierz zlecenie i mechanika');
            return;
        }

        try {
            await apiPost('/assignments', {
                workOrderId: Number(workOrderId),
                mechanicUserId: Number(mechanicUserId),
                plannedHours: plannedHours ? Number(plannedHours) : null
            });

            nav('/workorders');
        } catch (err) {
            setError(String(err.message));
        }
    }

    return (
        <div style={{ maxWidth: 520, margin: '30px auto' }}>
            <h2>Przydziel mechanika do zlecenia</h2>

            {error && <p style={{ color: 'crimson' }}>{error}</p>}

            <form onSubmit={onSubmit}>
                <div>
                    <label>Zlecenie</label>
                    <select
                        style={{ width: '100%' }}
                        value={workOrderId}
                        onChange={e => setWorkOrderId(e.target.value)}
                    >
                        <option value="">-- wybierz --</option>
                        {workOrders.map(wo => (
                            <option key={wo.Id} value={wo.Id}>
                                #{wo.Id} | {wo.Brand} {wo.Model} ({wo.PlateNumber}) | {wo.Status}
                            </option>
                        ))}
                    </select>
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>Mechanik</label>
                    <select
                        style={{ width: '100%' }}
                        value={mechanicUserId}
                        onChange={e => setMechanicUserId(e.target.value)}
                    >
                        <option value="">-- wybierz --</option>
                        {mechanics.map(m => (
                            <option key={m.Id} value={m.Id}>
                                {m.FirstName} {m.LastName} ({m.Email})
                            </option>
                        ))}
                    </select>
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>Planowane godziny (opcjonalnie)</label>
                    <input
                        style={{ width: '100%' }}
                        value={plannedHours}
                        onChange={e => setPlannedHours(e.target.value)}
                        placeholder="np. 2.5"
                    />
                </div>

                <button style={{ marginTop: 12 }}>Zapisz</button>
            </form>
        </div>
    );
}
