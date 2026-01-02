import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiGet, apiDelete, apiPut } from '../services/api';
import { useTranslation } from 'react-i18next';

export default function WorkOrderDetails() {
    const { t } = useTranslation();
    const { id } = useParams();

    const [order, setOrder] = useState(null);
    const [assignments, setAssignments] = useState([]);
    const [hours, setHours] = useState({});
    const [error, setError] = useState('');
    const [info, setInfo] = useState('');

    function load() {
        setError('');
        setInfo('');

        apiGet(`/workorders/${id}`)
            .then(data => setOrder(data))
            .catch(err => setError(String(err.message)));

        apiGet(`/workorders/${id}/assignments`)
            .then(rows => {
                setAssignments(rows);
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
            [assignmentId]: { ...prev[assignmentId], [field]: value }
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
                setError(t('assignments.plannedHours') + ' - ' + t('mustBeNumber', { defaultValue: 'musi być liczbą lub puste' }));
                return;
            }
            if (actual !== null && Number.isNaN(actual)) {
                setError(t('assignments.actualHours') + ' - ' + t('mustBeNumber', { defaultValue: 'musi być liczbą lub puste' }));
                return;
            }

            await apiPut(`/assignments/${assignmentId}`, { plannedHours: planned, actualHours: actual });
            setInfo(t('saved'));
            load();
        } catch (err) {
            setError(String(err.message));
        }
    }

    async function onDeleteAssignment(assignmentId) {
        setError('');
        setInfo('');

        if (!confirm(`${t('common.confirmDelete')} (ID=${assignmentId})`)) return;

        try {
            await apiDelete(`/assignments/${assignmentId}`);
            setInfo(t('deleted', { defaultValue: 'Usunięto ✅' }));
            load();
        } catch (err) {
            setError(String(err.message));
        }
    }

    return (
        <div style={{ maxWidth: 900, margin: '30px auto' }}>
            <h2>{t('workorders.detailsTitle')} #{id}</h2>

            <div style={{ marginBottom: 12 }}>
                <Link to="/workorders">← {t('common.back')}</Link>
            </div>

            {error && <p style={{ color: 'crimson' }}>{error}</p>}
            {info && <p style={{ color: 'green' }}>{info}</p>}

            {order ? (
                <div style={{ border: '1px solid #ddd', padding: 12, marginBottom: 18 }}>
                    <p><b>{t('workorders.status')}:</b> {order.Status}</p>
                    <p><b>{t('vehicles.titleAll')}:</b> {order.Brand} {order.Model} ({order.PlateNumber})</p>
                    <p><b>{t('workorders.description')}:</b> {order.Description ?? '-'}</p>
                    <p><b>{t('workorders.estimatedCost')}:</b> {order.EstimatedCost ?? '-'}</p>
                    <p><b>{t('workorders.finalCost')}:</b> {order.FinalCost ?? '-'}</p>
                    <p><b>{t('workorders.createdAt')}:</b> {order.CreatedAt ? new Date(order.CreatedAt).toLocaleString() : '-'}</p>
                </div>
            ) : (
                <p>{t('common.loading')}</p>
            )}

            <h3>{t('assignments.addTitle')}</h3>

            <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>{t('assignments.mechanic')}</th>
                    <th>{t('auth.email')}</th>
                    <th>{t('assignments.plannedHours')}</th>
                    <th>{t('assignments.actualHours')}</th>
                    <th>{t('common.actions')}</th>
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
                            <button onClick={() => onSaveHours(a.Id)}>{t('assignments.saveHours')}</button>
                            <button style={{ marginLeft: 8 }} onClick={() => onDeleteAssignment(a.Id)}>
                                {t('common.delete')}
                            </button>
                        </td>
                    </tr>
                ))}

                {assignments.length === 0 && (
                    <tr>
                        <td colSpan="6" style={{ textAlign: 'center' }}>{t('assignments.noAssignments')}</td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    );
}
