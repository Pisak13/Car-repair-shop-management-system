import { useState } from 'react';
import { apiPost } from '../services/api';
import { getUser } from '../services/auth';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function AddWorkOrder() {
    const { t } = useTranslation();
    const user = getUser();
    const nav = useNavigate();

    const [customerUserId, setCustomerUserId] = useState('');
    const [vehicleId, setVehicleId] = useState('');
    const [statusId, setStatusId] = useState('1');
    const [description, setDescription] = useState('');
    const [estimatedCost, setEstimatedCost] = useState('');
    const [error, setError] = useState('');

    async function onSubmit(e) {
        e.preventDefault();
        setError('');

        if (!user || (user.role !== 'Mechanic' && user.role !== 'Admin')) {
            setError(t('auth.invalidLogin'));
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
            setError(t('workorders.deleteBlocked'));
        }
    }

    return (
        <div style={{ maxWidth: 520, margin: '30px auto' }}>
            <h2>{t('workorders.addTitle')}</h2>

            <form onSubmit={onSubmit}>
                <div>
                    <label>{t('workorders.customerId')}</label>
                    <input
                        value={customerUserId}
                        onChange={e => setCustomerUserId(e.target.value)}
                        style={{ width: '100%' }}
                    />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('workorders.vehicleId')}</label>
                    <input
                        value={vehicleId}
                        onChange={e => setVehicleId(e.target.value)}
                        style={{ width: '100%' }}
                    />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('workorders.status')}</label>
                    <select
                        value={statusId}
                        onChange={e => setStatusId(e.target.value)}
                        style={{ width: '100%' }}
                    >
                        <option value="1">{t('workorders.statuses.1')}</option>
                        <option value="2">{t('workorders.statuses.2')}</option>
                        <option value="3">{t('workorders.statuses.3')}</option>
                        <option value="4">{t('workorders.statuses.4')}</option>
                        <option value="5">{t('workorders.statuses.5')}</option>
                        <option value="6">{t('workorders.statuses.6')}</option>
                    </select>
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('workorders.description')}</label>
                    <textarea
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        style={{ width: '100%' }}
                    />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('workorders.estimatedCost')}</label>
                    <input
                        value={estimatedCost}
                        onChange={e => setEstimatedCost(e.target.value)}
                        style={{ width: '100%' }}
                    />
                </div>

                {error && <p style={{ color: 'crimson' }}>{error}</p>}

                <button style={{ marginTop: 12 }}>
                    {t('common.save')}
                </button>
            </form>
        </div>
    );
}
