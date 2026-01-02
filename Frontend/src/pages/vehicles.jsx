import { useEffect, useState } from 'react';
import { apiGet, apiDelete } from '../services/api';
import { useTranslation } from 'react-i18next';

export default function Vehicles() {
    const { t } = useTranslation();
    const [vehicles, setVehicles] = useState([]);
    const [error, setError] = useState('');

    function load() {
        apiGet('/vehicles')
            .then(setVehicles)
            .catch(() => setError(t('vehiclesFetchError', { defaultValue: 'Nie udało się pobrać pojazdów' })));
    }

    useEffect(() => {
        load();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    async function onDelete(id) {
        setError('');
        if (!confirm(`${t('common.confirmDelete')} (ID=${id})`)) return;

        try {
            await apiDelete(`/vehicles/${id}`);
            load();
        } catch (err) {
            setError(String(err.message));
        }
    }

    return (
        <div style={{ maxWidth: 900, margin: '30px auto' }}>
            <h2>{t('vehicles.titleAll')}</h2>
            {error && <p style={{ color: 'crimson' }}>{error}</p>}

            <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>{t('vehicles.brand')}</th>
                    <th>{t('vehicles.model')}</th>
                    <th>{t('vehicles.plateNumber')}</th>
                    <th>{t('vehicles.year')}</th>
                    <th>{t('vehicles.mileage')}</th>
                    <th>{t('common.actions')}</th>
                </tr>
                </thead>
                <tbody>
                {vehicles.map(v => (
                    <tr key={v.Id}>
                        <td>{v.Id}</td>
                        <td>{v.Brand}</td>
                        <td>{v.Model}</td>
                        <td>{v.PlateNumber}</td>
                        <td>{v.Year}</td>
                        <td>{v.Mileage}</td>
                        <td>
                            <button onClick={() => onDelete(v.Id)}>{t('common.delete')}</button>
                        </td>
                    </tr>
                ))}
                {vehicles.length === 0 && (
                    <tr>
                        <td colSpan="7" style={{ textAlign: 'center' }}>{t('common.none')}</td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    );
}
