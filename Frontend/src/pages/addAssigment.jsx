import { useEffect, useState } from 'react';
import { apiGet, apiPost } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function AddAssignment() {
    const { t } = useTranslation();
    const nav = useNavigate();

    const [workOrders, setWorkOrders] = useState([]);
    const [mechanics, setMechanics] = useState([]);

    const [workOrderId, setWorkOrderId] = useState('');
    const [mechanicUserId, setMechanicUserId] = useState('');
    const [plannedHours, setPlannedHours] = useState('');

    const [error, setError] = useState('');

    useEffect(() => {
        setError('');

        Promise.all([
            apiGet('/workorders'),        // backend zwraca TABLICĘ
            apiGet('/users/mechanics')    // backend zwraca TABLICĘ
        ])
            .then(([wo, mechs]) => {
                setWorkOrders(Array.isArray(wo) ? wo : []);
                setMechanics(Array.isArray(mechs) ? mechs : []);
            })
            .catch(err => setError(String(err.message)));
    }, []);

    async function onSubmit(e) {
        e.preventDefault();
        setError('');

        if (!workOrderId || !mechanicUserId) {
            setError(t('assignments.pickError'));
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
            <h2>{t('assignments.addTitle')}</h2>

            {error && <p style={{ color: 'crimson' }}>{error}</p>}

            <form onSubmit={onSubmit}>
                <div>
                    <label>{t('assignments.workOrder')}</label>
                    <select
                        style={{ width: '100%' }}
                        value={workOrderId}
                        onChange={e => setWorkOrderId(e.target.value)}
                    >
                        <option value="">{t('assignments.pickOption')}</option>
                        {workOrders.map(wo => (
                            <option key={wo.Id} value={wo.Id}>
                                #{wo.Id} | {wo.Brand} {wo.Model} ({wo.PlateNumber}) | {wo.Status}
                            </option>
                        ))}
                    </select>
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('assignments.mechanic')}</label>
                    <select
                        style={{ width: '100%' }}
                        value={mechanicUserId}
                        onChange={e => setMechanicUserId(e.target.value)}
                    >
                        <option value="">{t('assignments.pickOption')}</option>
                        {mechanics.map(m => (
                            <option key={m.Id} value={m.Id}>
                                {m.FirstName} {m.LastName} ({m.Email})
                            </option>
                        ))}
                    </select>
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('assignments.plannedHours')}</label>
                    <input
                        style={{ width: '100%' }}
                        value={plannedHours}
                        onChange={e => setPlannedHours(e.target.value)}
                        placeholder="2.5"
                    />
                </div>

                <button style={{ marginTop: 12 }}>
                    {t('common.save')}
                </button>
            </form>
        </div>
    );
}
