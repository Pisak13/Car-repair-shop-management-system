import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { apiGet, apiPut } from '../services/api';
import { useTranslation } from 'react-i18next';

export default function EditMyVehicle() {
    const { id } = useParams();
    const nav = useNavigate();
    const { t } = useTranslation();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [brand, setBrand] = useState('');
    const [model, setModel] = useState('');
    const [year, setYear] = useState('');
    const [mileage, setMileage] = useState('');
    const [plateNumber, setPlateNumber] = useState('');
    const [vin, setVin] = useState('');

    useEffect(() => {
        setError('');
        setLoading(true);


        apiGet(`/vehicles/${id}`)
            .then(v => {
                setBrand(v?.Brand ?? '');
                setModel(v?.Model ?? '');
                setYear(String(v?.Year ?? ''));
                setMileage(String(v?.Mileage ?? ''));
                setPlateNumber(v?.PlateNumber ?? '');
                setVin(v?.VIN ?? '');
                setLoading(false);
            })
            .catch(err => {
                setError(String(err.message));
                setLoading(false);
            });
    }, [id]);

    async function onSubmit(e) {
        e.preventDefault();
        setError('');

        try {
            await apiPut(`/my/vehicles/${id}`, {
                brand,
                model,
                year: Number(year),
                mileage: Number(mileage),
                plateNumber,
                vin
            });

            nav('/my/vehicles');
        } catch (err) {
            setError(String(err.message));
        }
    }



    return (
        <div style={{ maxWidth: 520, margin: '30px auto' }}>
            <h2>{t('vehicles.editTitle')}</h2>

            {error && <p style={{ color: 'red' }}>{error}</p>}

            <form onSubmit={onSubmit}>
                <div>
                    <label>{t('vehicles.brand')}</label>
                    <input style={{ width: '100%' }} value={brand} onChange={e => setBrand(e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('vehicles.model')}</label>
                    <input style={{ width: '100%' }} value={model} onChange={e => setModel(e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('vehicles.year')}</label>
                    <input style={{ width: '100%' }} value={year} onChange={e => setYear(e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('vehicles.mileage')}</label>
                    <input style={{ width: '100%' }} value={mileage} onChange={e => setMileage(e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('vehicles.plateNumber')}</label>
                    <input style={{ width: '100%' }} value={plateNumber} onChange={e => setPlateNumber(e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('vehicles.vin')}</label>
                    <input style={{ width: '100%' }} value={vin} onChange={e => setVin(e.target.value)} />
                </div>

                <button style={{ marginTop: 12 }}>{t('common.save')}</button>
            </form>
        </div>
    );
}
