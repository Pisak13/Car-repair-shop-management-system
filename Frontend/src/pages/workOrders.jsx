import { useEffect, useState } from 'react';
import { apiGet, apiDelete } from '../services/api';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function WorkOrders() {
    const { t } = useTranslation();
    const [workOrders, setWorkOrders] = useState([]);
    const [error, setError] = useState('');

    function load() {
        setError('');
        apiGet('/workorders')
            .then(res => setWorkOrders(Array.isArray(res) ? res : []))
            .catch(() => setError('Nie udało się pobrać zleceń'));
    }

    useEffect(() => {
        load();
    }, []);

    async function onDelete(id) {
        setError('');
        if (!confirm(`${t('common.confirmDelete')} (ID=${id})`)) return;

        try {
            await apiDelete(`/workorders/${id}`);
            load();
        } catch (err) {
            setError(String(err.message));
        }
    }

    return (
        <div style={{ maxWidth: 1000, margin: '30px auto' }}>
            <h2>{t('workorders.titleAll')}</h2>
            {error && <p style={{ color: 'crimson' }}>{error}</p>}

            <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>{t('workorders.createdAt')}</th>
                    <th>{t('workorders.status')}</th>
                    <th>{t('vehicles.brand')}</th>
                    <th>{t('vehicles.model')}</th>
                    <th>{t('vehicles.plateNumber')}</th>
                    <th>{t('workorders.estimatedCost')}</th>
                    <th>{t('workorders.finalCost')}</th>
                    <th>{t('common.actions')}</th>
                </tr>
                </thead>

                <tbody>
                {workOrders.map(o => (
                    <tr key={o.Id}>
                        <td>{o.Id}</td>
                        <td>{o.CreatedAt ? new Date(o.CreatedAt).toLocaleString() : '-'}</td>
                        <td>{o.Status}</td>
                        <td>{o.Brand}</td>
                        <td>{o.Model}</td>
                        <td>{o.PlateNumber}</td>
                        <td>{o.EstimatedCost ?? '-'}</td>
                        <td>{o.FinalCost ?? '-'}</td>
                        <td>
                            <Link to={`/workorders/${o.Id}`}>{t('details', { defaultValue: 'Szczegóły' })}</Link>
                            <span style={{ margin: '0 8px' }}>|</span>
                            <button onClick={() => onDelete(o.Id)}>{t('common.delete')}</button>
                        </td>
                    </tr>
                ))}

                {workOrders.length === 0 && (
                    <tr>
                        <td colSpan="9" style={{ textAlign: 'center' }}>{t('common.none')}</td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    );
}
