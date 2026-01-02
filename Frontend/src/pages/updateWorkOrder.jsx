import { useEffect, useState } from 'react';
import { apiGet, apiPut } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function UpdateWorkOrder() {
    const nav = useNavigate();
    const { t } = useTranslation();

    const [workOrders, setWorkOrders] = useState([]);
    const [selectedId, setSelectedId] = useState('');

    const [statusId, setStatusId] = useState('1');
    const [description, setDescription] = useState('');
    const [finalCost, setFinalCost] = useState('');

    const [error, setError] = useState('');
    const [info, setInfo] = useState('');

    useEffect(() => {
        apiGet('/workorders')
            .then(data => setWorkOrders(data))
            .catch(err => setError(String(err.message)));
    }, []);

    // po wyborze zlecenia
    useEffect(() => {
        setError('');
        setInfo('');
        if (!selectedId) return;

        const wo = workOrders.find(x => String(x.Id) === String(selectedId));
        if (!wo) return;

        setDescription(wo.Description ?? '');
        setFinalCost(wo.FinalCost ?? '');
    }, [selectedId, workOrders]);

    async function onSubmit(e) {
        e.preventDefault();
        setError('');
        setInfo('');

        if (!selectedId) {
            setError(t('workorders.selectOrderError'));
            return;
        }

        try {
            await apiPut(`/workorders/${selectedId}`, {
                statusId: Number(statusId),
                description: description || null,
                finalCost: finalCost === '' ? null : Number(finalCost)
            });

            setInfo(t('workorders.saveSuccess'));
        } catch (err) {
            setError(String(err.message));
        }
    }

    return (
        <div style={{ maxWidth: 520, margin: '30px auto' }}>
            <h2>{t('workorders.updateTitle')}</h2>

            {error && <p style={{ color: 'crimson' }}>{error}</p>}
            {info && <p style={{ color: 'green' }}>{info}</p>}

            <form onSubmit={onSubmit}>
                <div>
                    <label>{t('workorders.selectOrder')}</label>
                    <select
                        style={{ width: '100%' }}
                        value={selectedId}
                        onChange={e => setSelectedId(e.target.value)}
                    >
                        <option value="">{t('workorders.selectPlaceholder')}</option>
                        {workOrders.map(wo => (
                            <option key={wo.Id} value={wo.Id}>
                                #{wo.Id} | {wo.Brand} {wo.Model} ({wo.PlateNumber}) | {wo.Status}
                            </option>
                        ))}
                    </select>
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('workorders.status')}</label>
                    <select
                        style={{ width: '100%' }}
                        value={statusId}
                        onChange={e => setStatusId(e.target.value)}
                    >
                        {Object.entries(t('workorders.statuses', { returnObjects: true }))
                            .map(([id, label]) => (
                                <option key={id} value={id}>{label}</option>
                            ))}
                    </select>
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('workorders.description')}</label>
                    <textarea
                        style={{ width: '100%' }}
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                    />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('workorders.finalCost')}</label>
                    <input
                        style={{ width: '100%' }}
                        value={finalCost}
                        onChange={e => setFinalCost(e.target.value)}
                        placeholder="np. 1200.00"
                    />
                </div>

                <button style={{ marginTop: 12 }}>
                    {t('common.save')}
                </button>
            </form>
        </div>
    );
}
