import { useState } from 'react';
import { apiPost } from '../services/api';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Register() {
    const { t } = useTranslation();
    const nav = useNavigate();

    const [form, setForm] = useState({
        email: '',
        password: '',
        firstName: '',
        lastName: '',
        phone: ''
    });

    const [error, setError] = useState('');

    function setField(name, value) {
        setForm(prev => ({ ...prev, [name]: value }));
    }

    async function onSubmit(e) {
        e.preventDefault();
        setError('');

        try {
            await apiPost('/register', form);
            nav('/');
        } catch (err) {
            setError(t('auth.registerError'));
        }
    }

    return (
        <div style={{ maxWidth: 420, margin: '40px auto' }}>
            <h2>{t('auth.registerTitle')}</h2>

            <form onSubmit={onSubmit}>
                <div>
                    <label>{t('auth.email')}</label>
                    <input style={{ width: '100%' }} value={form.email} onChange={e => setField('email', e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('auth.password')}</label>
                    <input
                        type="password"
                        style={{ width: '100%' }}
                        value={form.password}
                        onChange={e => setField('password', e.target.value)}
                    />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('auth.firstName')}</label>
                    <input style={{ width: '100%' }} value={form.firstName} onChange={e => setField('firstName', e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('auth.lastName')}</label>
                    <input style={{ width: '100%' }} value={form.lastName} onChange={e => setField('lastName', e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('auth.phone')}</label>
                    <input style={{ width: '100%' }} value={form.phone} onChange={e => setField('phone', e.target.value)} />
                </div>

                {error && <p style={{ color: 'crimson' }}>{error}</p>}

                <button style={{ marginTop: 12 }}>{t('auth.signUp')}</button>
            </form>

            <p style={{ marginTop: 12 }}>
                {t('auth.goLogin')} <Link to="/">{t('auth.signIn')}</Link>
            </p>
        </div>
    );
}
