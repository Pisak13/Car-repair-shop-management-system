import { useEffect, useState } from 'react';
import { apiDelete, apiGet } from '../services/api';
import { useTranslation } from 'react-i18next';

export default function UsersList() {
    const { t } = useTranslation();
    const [users, setUsers] = useState([]);
    const [error, setError] = useState('');

    function load() {
        apiGet('/users')
            .then(setUsers)
            .catch(err => setError(String(err.message)));
    }

    useEffect(() => {
        load();
    }, []);

    async function onDelete(id) {
        setError('');
        if (!confirm(`${t('common.confirmDelete')} (ID=${id})`)) return;

        try {
            await apiDelete(`/users/${id}`);
            load();
        } catch (err) {
            setError(String(err.message));
        }
    }

    return (
        <div style={{ maxWidth: 900, margin: '30px auto' }}>
            <h2>{t('admin.usersTitle')}</h2>

            {error && <p style={{ color: 'crimson' }}>{error}</p>}

            <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>{t('admin.role')}</th>
                    <th>{t('admin.email')}</th>
                    <th>{t('admin.firstName')}</th>
                    <th>{t('admin.lastName')}</th>
                    <th>{t('admin.phone')}</th>
                    <th>{t('common.actions')}</th>
                </tr>
                </thead>
                <tbody>
                {users.map(u => (
                    <tr key={u.Id}>
                        <td>{u.Id}</td>
                        <td>{u.Role}</td>
                        <td>{u.Email}</td>
                        <td>{u.FirstName}</td>
                        <td>{u.LastName}</td>
                        <td>{u.Phone ?? '-'}</td>
                        <td>
                            <button onClick={() => onDelete(u.Id)}>{t('common.delete')}</button>
                        </td>
                    </tr>
                ))}

                {users.length === 0 && (
                    <tr>
                        <td colSpan="7" style={{ textAlign: 'center' }}>{t('common.none')}</td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    );
}
