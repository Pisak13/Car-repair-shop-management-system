import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiGet, apiDelete, apiPut } from '../services/api';

export default function WorkOrderDetails() {
    const { id } = useParams();

    const [order, setOrder] = useState(null);
    const [assignments, setAssignments] = useState([]);
    const [hours, setHours] = useState({});
    const [error, setError] = useState('');
    const [info, setInfo] = useState('');

    function load() {
        setError('');
        setInfo('');

        // 1) Szczegóły zlecenia
        apiGet(`/workorders/${id}`)
            .then(data => setOrder(data))
            .catch(err => setError(String(err.message)));

        // 2) Przydziały mechaników do zlecenia
        apiGet(`/workorders/${id}/assignments`)
            .then(rows => {
                setAssignments(rows);

                // inicjalizacja wartości inputów Planned/Actual
                const init = {};
                rows.forEach(a => {
                    init[a.Id] = {
                        plannedHours: a.PlannedHours ?? '',
                        actualHours: a.ActualHours ?? ''
                    };
                });
                setHours(init);
            })
            .catch(err => setError(String(err.message)));
    }

    useEffect(() => {
        load();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    function setHourField(assignmentId, field, value) {
        setHours(prev => ({
            ...prev,
            [assignmentId]: {
                ...prev[assignmentId],
                [field]: value
            }
        }));
    }

    async function onSaveHours(assignmentId) {
        setError('');
        setInfo('');

        try {
            const row = hours[assignmentId] || { plannedHours: '', actualHours: '' };

            const planned = row.plannedHours === '' ? null : Number(row.plannedHours);
            const actual = row.actualHours === '' ? null : Number(row.actualHours);

            if (planned !== null && Number.isNaN(planned)) {
                setError('PlannedHours musi być liczbą lub puste');
                return;
            }

            if (actual !== null && Number.isNaN(actual)) {
                setError('ActualHours musi być liczbą lub puste');
                return;
            }

            await apiPut(`/assignments/${assignmentId}`, {
                plannedHours: planned,
                actualHours: actual
            });

            setInfo('Zapisano godziny ✅');
            load();
        } catch (err) {
            setError(String(err.message));
        }
    }

    async function onDeleteAssignment(assignmentId) {
        setError('');
        setInfo('');

        if (!confirm(`Usunąć przydział ID=${assignmentId}?`)) return;

        try {
            await apiDelete(`/assignments/${assignmentId}`);
            setInfo('Usunięto przydział ✅');
            load();
        } catch (err) {
            setError(String(err.message));
        }
    }

    return (
        <div style={{ maxWidth: 900, margin: '30px auto' }}>
            <h2>Szczegóły zlecenia #{id}</h2>

            <div style={{ marginBottom: 12 }}>
                <Link to="/workorders">← Wróć do zleceń</Link>
            </div>

            {error && <p style={{ color: 'crimson' }}>{error}</p>}
            {info && <p style={{ color: 'green' }}>{info}</p>}

            {order ? (
                <div style={{ border: '1px solid #ddd', padding: 12, marginBottom: 18 }}>
                    <p><b>Status:</b> {order.Status}</p>
                    <p><b>Pojazd:</b> {order.Brand} {order.Model} ({order.PlateNumber})</p>
                    <p><b>Opis:</b> {order.Description ?? '-'}</p>
                    <p><b>EstimatedCost:</b> {order.EstimatedCost ?? '-'}</p>
                    <p><b>FinalCost:</b> {order.FinalCost ?? '-'}</p>
                    <p><b>CreatedAt:</b> {order.CreatedAt ? new Date(order.CreatedAt).toLocaleString() : '-'}</p>
                </div>
            ) : (
                <p>Ładowanie danych zlecenia...</p>
            )}

            <h3>Przydzieleni mechanicy</h3>

            <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Mechanik</th>
                    <th>Email</th>
                    <th>PlannedHours</th>
                    <th>ActualHours</th>
                    <th>Akcje</th>
                </tr>
                </thead>
                <tbody>
                {assignments.map(a => (
                    <tr key={a.Id}>
                        <td>{a.Id}</td>
                        <td>{a.FirstName} {a.LastName}</td>
                        <td>{a.Email}</td>

                        <td>
                            <input
                                style={{ width: 90 }}
                                value={hours[a.Id]?.plannedHours ?? ''}
                                onChange={e => setHourField(a.Id, 'plannedHours', e.target.value)}
                                placeholder="np. 2.5"
                            />
                        </td>

                        <td>
                            <input
                                style={{ width: 90 }}
                                value={hours[a.Id]?.actualHours ?? ''}
                                onChange={e => setHourField(a.Id, 'actualHours', e.target.value)}
                                placeholder="np. 3"
                            />
                        </td>

                        <td>
                            <button onClick={() => onSaveHours(a.Id)}>Zapisz godziny</button>
                            <button style={{ marginLeft: 8 }} onClick={() => onDeleteAssignment(a.Id)}>
                                Usuń
                            </button>
                        </td>
                    </tr>
                ))}

                {assignments.length === 0 && (
                    <tr>
                        <td colSpan="6" style={{ textAlign: 'center' }}>Brak przydziałów</td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    );
}
