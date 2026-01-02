import { useState } from 'react';
import { apiPost } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function AddVehicle() {
    const { t } = useTranslation();
    const nav = useNavigate();

    const [form, setForm] = useState({
        ownerUserId: '',
        brand: '',
        model: '',
        year: '',
        mileage: '',
        plateNumber: '',
        vin: ''
    });

    const [error, setError] = useState('');

    function setField(name, value) {
        setForm(prev => ({ ...prev, [name]: value }));
    }

    async function onSubmit(e) {
        e.preventDefault();
        setError('');

        if (!form.ownerUserId) {
            setError(t('vehicles.requiredOwner'));
            return;
        }

        try {
            await apiPost('/vehicles', {
                ownerUserId: Number(form.ownerUserId),
                brand: form.brand,
                model: form.model,
                year: Number(form.year),
                mileage: Number(form.mileage),
                plateNumber: form.plateNumber,
                vin: form.vin
            });

            nav('/vehicles');
        } catch (err) {
            setError(String(err.message));
        }
    }

    return (
        <div style={{ maxWidth: 520, margin: '30px auto' }}>
            <h2>{t('vehicles.addTitle')}</h2>

            {error && <p style={{ color: 'crimson' }}>{error}</p>}

            <form onSubmit={onSubmit}>
                <div>
                    <label>{t('vehicles.ownerUserId')}</label>
                    <input
                        style={{ width: '100%' }}
                        value={form.ownerUserId}
                        onChange={e => setField('ownerUserId', e.target.value)}
                        placeholder="np. 3"
                    />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('vehicles.brand')}</label>
                    <input style={{ width: '100%' }} value={form.brand} onChange={e => setField('brand', e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('vehicles.model')}</label>
                    <input style={{ width: '100%' }} value={form.model} onChange={e => setField('model', e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('vehicles.year')}</label>
                    <input style={{ width: '100%' }} value={form.year} onChange={e => setField('year', e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('vehicles.mileage')}</label>
                    <input style={{ width: '100%' }} value={form.mileage} onChange={e => setField('mileage', e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('vehicles.plateNumber')}</label>
                    <input style={{ width: '100%' }} value={form.plateNumber} onChange={e => setField('plateNumber', e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('vehicles.vin')}</label>
                    <input style={{ width: '100%' }} value={form.vin} onChange={e => setField('vin', e.target.value)} />
                </div>

                <button style={{ marginTop: 12 }}>{t('common.save')}</button>
            </form>
        </div>
    );
}
