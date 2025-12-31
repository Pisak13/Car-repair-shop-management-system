import { useState } from 'react';
import { apiPost } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function AddUserAdmin() {
    const nav = useNavigate();

    const [form, setForm] = useState({
        roleId: '1', // domyślnie customer
        email: '',
        password: '',
        firstName: '',
        lastName: '',
        phone: ''
    });

    const [error, setError] = useState('');
    const [info, setInfo] = useState('');

    function setField(name, value) {
        setForm(prev => ({ ...prev, [name]: value }));
    }

    async function onSubmit(e) {
        e.preventDefault();
        setError('');
        setInfo('');

        try {
            await apiPost('/users', {
                roleId: Number(form.roleId),
                email: form.email,
                password: form.password,
                firstName: form.firstName,
                lastName: form.lastName,
                phone: form.phone || null
            });

            setInfo('Użytkownik dodany ✅');
            nav('/admin/users');
        } catch (err) {
            setError(String(err.message));
        }
    }

    return (
        <div style={{ maxWidth: 520, margin: '30px auto' }}>
            <h2>Dodaj użytkownika (Admin)</h2>

            {error && <p style={{ color: 'crimson' }}>{error}</p>}
            {info && <p style={{ color: 'green' }}>{info}</p>}

            <form onSubmit={onSubmit}>
                <div>
                    <label>Rola</label>
                    <select
                        style={{ width: '100%' }}
                        value={form.roleId}
                        onChange={e => setField('roleId', e.target.value)}
                    >
                        <option value="1">Customer</option>
                        <option value="2">Mechanic</option>
                        <option value="3">Admin</option>
                    </select>
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>Email</label>
                    <input style={{ width: '100%' }} value={form.email} onChange={e => setField('email', e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>Hasło</label>
                    <input type="password" style={{ width: '100%' }} value={form.password} onChange={e => setField('password', e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>Imię</label>
                    <input style={{ width: '100%' }} value={form.firstName} onChange={e => setField('firstName', e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>Nazwisko</label>
                    <input style={{ width: '100%' }} value={form.lastName} onChange={e => setField('lastName', e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>Telefon (opcjonalnie)</label>
                    <input style={{ width: '100%' }} value={form.phone} onChange={e => setField('phone', e.target.value)} />
                </div>

                <button style={{ marginTop: 12 }}>Dodaj</button>
            </form>
        </div>
    );
}
