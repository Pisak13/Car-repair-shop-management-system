import { useState } from 'react';
import { apiPost } from '../services/api';
import { setUser } from '../services/auth';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Login() {
    const { t } = useTranslation();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const nav = useNavigate();

    async function onSubmit(e) {
        e.preventDefault();
        setError('');
        try {
            const user = await apiPost('/login', { email, password });
            setUser(user);
            nav('/dashboard');
        } catch (err) {
            setError(t('auth.invalidLogin'));
        }
    }

    return (
        <div style={{ maxWidth: 360, margin: '40px auto' }}>
            <h2>{t('auth.loginTitle')}</h2>

            <form onSubmit={onSubmit}>
                <div>
                    <label>{t('auth.email')}</label>
                    <input value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%' }} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('auth.password')}</label>
                    <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        style={{ width: '100%' }}
                    />
                </div>

                {error && <p style={{ color: 'crimson' }}>{error}</p>}

                <button style={{ marginTop: 12 }}>{t('auth.signIn')}</button>
            </form>

            <p style={{ marginTop: 12 }}>
                {t('auth.goRegister')} <Link to="/register">{t('auth.signUp')}</Link>
            </p>
        </div>
    );
}
