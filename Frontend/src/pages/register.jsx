import { useState } from 'react';
import { apiPost } from '../services/api';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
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
            // prosto: pokaż komunikat
            setError('Nie udało się zarejestrować (sprawdź dane lub email jest zajęty)');
        }
    }

    return (
        <div style={{ maxWidth: 420, margin: '40px auto' }}>
            <h2>Rejestracja klienta</h2>

            <form onSubmit={onSubmit}>
                <div>
                    <label>Email</label>
                    <input
                        style={{ width: '100%' }}
                        value={form.email}
                        onChange={e => setField('email', e.target.value)}
                    />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>Hasło</label>
                    <input
                        type="password"
                        style={{ width: '100%' }}
                        value={form.password}
                        onChange={e => setField('password', e.target.value)}
                    />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>Imię</label>
                    <input
                        style={{ width: '100%' }}
                        value={form.firstName}
                        onChange={e => setField('firstName', e.target.value)}
                    />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>Nazwisko</label>
                    <input
                        style={{ width: '100%' }}
                        value={form.lastName}
                        onChange={e => setField('lastName', e.target.value)}
                    />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>Telefon (opcjonalnie)</label>
                    <input
                        style={{ width: '100%' }}
                        value={form.phone}
                        onChange={e => setField('phone', e.target.value)}
                    />
                </div>

                {error && <p style={{ color: 'crimson' }}>{error}</p>}

                <button style={{ marginTop: 12 }}>Zarejestruj</button>
            </form>

            <p style={{ marginTop: 12 }}>
                Masz już konto? <Link to="/">Zaloguj się</Link>
            </p>
        </div>
    );
}
