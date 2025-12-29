import { useState } from 'react';
import { apiPost } from '../services/api';
import { setUser } from '../services/auth';
import { useNavigate } from 'react-router-dom';

export default function Login() {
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
            setError('Błędny email lub hasło');
        }
    }

    return (
        <div style={{ maxWidth: 360, margin: '40px auto' }}>
            <h2>Logowanie</h2>
            <form onSubmit={onSubmit}>
                <div>
                    <label>Email</label>
                    <input value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%' }} />
                </div>
                <div style={{ marginTop: 10 }}>
                    <label>Hasło</label>
                    <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: '100%' }} />
                </div>
                {error && <p style={{ color: 'crimson' }}>{error}</p>}
                <button style={{ marginTop: 12 }}>Zaloguj</button>

            </form>
            <p style={{ marginTop: 12 }}>
                Nie masz konta? <a href="/register">Zarejestruj</a>
            </p>

        </div>
    );
}
