import { useEffect, useState } from 'react';
import { apiGet } from '../services/api';
import { getUser } from '../services/auth';
import { useTranslation } from 'react-i18next';

export default function MyWorkOrders() {
    const { t } = useTranslation();
    const user = getUser();
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user) return;

        apiGet(`/customers/${user.id}/workorders`)
            .then(setOrders)
            .catch(err => setError(String(err.message)));
    }, [user]);

    return (
        <div style={{ maxWidth: 900, margin: '30px auto' }}>
            <h2>{t('workorders.titleMy')}</h2>

            {error && <p style={{ color: 'crimson' }}>{error}</p>}

            <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>{t('workorders.createdAt')}</th>
                    <th>{t('workorders.status')}</th>
                    <th>{t('vehicles.titleAll')}</th>
                    <th>{t('workorders.description')}</th>
                    <th>{t('workorders.estimatedCost')}</th>
                    <th>{t('workorders.finalCost')}</th>
                </tr>
                </thead>
                <tbody>
                {orders.map(o => (
                    <tr key={o.Id}>
                        <td>{o.Id}</td>
                        <td>{o.CreatedAt ? new Date(o.CreatedAt).toLocaleString() : '-'}</td>
                        <td>{o.Status}</td>
                        <td>{o.Brand} {o.Model} ({o.PlateNumber})</td>
                        <td>{o.Description ?? '-'}</td>
                        <td>{o.EstimatedCost ?? '-'}</td>
                        <td>{o.FinalCost ?? '-'}</td>
                    </tr>
                ))}

                {orders.length === 0 && (
                    <tr>
                        <td colSpan="7" style={{ textAlign: 'center' }}>{t('common.none')}</td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    );
}
