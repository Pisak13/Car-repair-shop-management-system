import { useEffect, useState } from 'react';
import {apiDelete, apiGet} from '../services/api';
import { getUser } from '../services/auth';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function MyVehicles() {
    const { t } = useTranslation();
    const user = getUser();
    const [vehicles, setVehicles] = useState([]);
    const [error, setError] = useState('');

    function load() {
        apiGet('/vehicles')
            .then(setVehicles)
            .catch(() => setError(t('vehiclesFetchError')));
    }


    useEffect(() => {
        if (!user) return;

        apiGet(`/owners/${user.id}/vehicles`)
            .then(setVehicles)
            .catch(err => setError(String(err.message)));
    }, [user]);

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
            <h2>{t('vehicles.titleMy')}</h2>

            <div style={{ marginBottom: 12 }}>
                <Link to="/my/vehicles/add">+ {t('vehicles.addBtn')}</Link>
            </div>

            {error && <p style={{ color: 'red' }}>{error}</p>}

            <table border="1" cellPadding="9" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>{t('vehicles.brand')}</th>
                    <th>{t('vehicles.model')}</th>
                    <th>{t('vehicles.year')}</th>
                    <th>{t('vehicles.mileage')}</th>
                    <th>{t('vehicles.plateNumber')}</th>
                    <th>{t('vehicles.vin')}</th>
                    <th>{t('common.actions')}</th>
                    <th>{t('common.actions')}</th>
                </tr>
                </thead>
                <tbody>
                {vehicles.map(v => (
                    <tr key={v.Id}>
                        <td>{v.Id}</td>
                        <td>{v.Brand}</td>
                        <td>{v.Model}</td>
                        <td>{v.Year}</td>
                        <td>{v.Mileage}</td>
                        <td>{v.PlateNumber}</td>
                        <td>{v.VIN}</td>
                        <td><Link to={`/my/vehicles/edit/${v.Id}`}>{t('vehicles.edit')}</Link></td>
                        <td>
                            <button onClick={() => onDelete(v.Id)}>{t('common.delete')}</button>
                        </td>
                    </tr>
                ))}


                </tbody>
            </table>
        </div>
    );
}
