import { useEffect, useState } from 'react';
import { apiGet, apiPut } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function UpdateWorkOrder() {
    const nav = useNavigate();

    const [workOrders, setWorkOrders] = useState([]);
    const [selectedId, setSelectedId] = useState('');

    const [statusId, setStatusId] = useState('1');
    const [description, setDescription] = useState('');
    const [finalCost, setFinalCost] = useState('');

    const [error, setError] = useState('');
    const [info, setInfo] = useState('');

    useEffect(() => {
        apiGet('/workorders')
            .then(data => {
                setWorkOrders(data);
            })
            .catch(err => setError(String(err.message)));
    }, []);

    // gdy wybierzesz zlecenie — wypełnij pola
    useEffect(() => {
        setInfo('');
        setError('');
        if (!selectedId) return;

        const wo = workOrders.find(x => String(x.Id) === String(selectedId));
        if (!wo) return;

        // status w liście jest nazwą, więc tutaj ustawiamy ręcznie domyślny
        // Najlepiej byłoby mieć Status_Id w GET /workorders. Jeśli nie masz,
        // to zostawiamy wybór statusu ręcznie.
        setDescription(wo.Description ?? '');
        setFinalCost(wo.FinalCost ?? '');
    }, [selectedId, workOrders]);

    async function onSubmit(e) {
        e.preventDefault();
        setError('');
        setInfo('');

        if (!selectedId) {
            setError('Wybierz zlecenie');
            return;
        }

        try {
            await apiPut(`/workorders/${selectedId}`, {
                statusId: Number(statusId),
                description: description || null,
                finalCost: finalCost === '' ? null : Number(finalCost)
            });

            setInfo('Zapisano zmiany ✅');
            // opcjonalnie wróć do listy:
            // nav('/workorders');
        } catch (err) {
            setError(String(err.message));
        }
    }

    return (
        <div style={{ maxWidth: 520, margin: '30px auto' }}>
            <h2>Aktualizuj zlecenie</h2>

            {error && <p style={{ color: 'crimson' }}>{error}</p>}
            {info && <p style={{ color: 'green' }}>{info}</p>}

            <form onSubmit={onSubmit}>
                <div>
                    <label>Zlecenie</label>
                    <select
                        style={{ width: '100%' }}
                        value={selectedId}
                        onChange={e => setSelectedId(e.target.value)}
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
                    <label>Status</label>
                    <select
                        style={{ width: '100%' }}
                        value={statusId}
                        onChange={e => setStatusId(e.target.value)}
                    >
                        <option value="1">Draft</option>
                        <option value="2">AwaitingApproval</option>
                        <option value="3">Approved</option>
                        <option value="4">InProgress</option>
                        <option value="5">Completed</option>
                        <option value="6">Cancelled</option>
                    </select>
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>Opis</label>
                    <textarea
                        style={{ width: '100%' }}
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                    />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>Koszt końcowy (FinalCost)</label>
                    <input
                        style={{ width: '100%' }}
                        value={finalCost}
                        onChange={e => setFinalCost(e.target.value)}
                        placeholder="np. 1200.00"
                    />
                </div>

                <button style={{ marginTop: 12 }}>Zapisz</button>
            </form>
        </div>
    );
}
