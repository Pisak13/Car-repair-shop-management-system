import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { apiGet, apiPut } from '../services/api';
import { useTranslation } from 'react-i18next';

export default function EditUserAdmin() {
    const { id } = useParams();
    const nav = useNavigate();
    const { t } = useTranslation();

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [roleId, setRoleId] = useState('1');
    const [email, setEmail] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [phone, setPhone] = useState('');

    useEffect(() => {
        setError('');
        setLoading(true);


        apiGet('/users')
            .then(users => {
                const user = Array.isArray(users) ? users.find(u => String(u.Id) === String(id)) : null;
                if (!user) {
                    setError('Nie znaleziono użytkownika');
                    setLoading(false);
                    return;
                }

                setRoleId(String(user.Role_id ?? 1));
                setEmail(user.Email ?? '');
                setFirstName(user.FirstName ?? '');
                setLastName(user.LastName ?? '');
                setPhone(user.Phone ?? '');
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
            await apiPut(`/users/${id}`, {
                roleId: Number(roleId),
                email,
                firstName,
                lastName,
                phone: phone === '' ? null : phone
            });

            nav('/admin/users');
        } catch (err) {
            setError(String(err.message));
        }
    }

    if (loading) return <p>{t('common.loading')}</p>;

    return (
        <div style={{ maxWidth: 520, margin: '30px auto' }}>
            <h2>{t('admin.editUser')} </h2>

            {error && <p style={{ color: 'red' }}>{error}</p>}

            <form onSubmit={onSubmit}>
                <div>
                    <label>{t('admin.role')}</label>
                    <select style={{ width: '100%' }} value={roleId} onChange={e => setRoleId(e.target.value)}>
                        <option value="1">{t('admin.roles.customer')}</option>
                        <option value="2">{t('admin.roles.mechanic')}</option>
                        <option value="3">{t('admin.roles.admin')}</option>
                    </select>
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('admin.email')}</label>
                    <input style={{ width: '100%' }} value={email} onChange={e => setEmail(e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('admin.firstName')}</label>
                    <input style={{ width: '100%' }} value={firstName} onChange={e => setFirstName(e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('admin.lastName')}</label>
                    <input style={{ width: '100%' }} value={lastName} onChange={e => setLastName(e.target.value)} />
                </div>

                <div style={{ marginTop: 10 }}>
                    <label>{t('admin.phone')}</label>
                    <input style={{ width: '100%' }} value={phone} onChange={e => setPhone(e.target.value)} />
                </div>

                <button style={{ marginTop: 12 }}>{t('common.save')}</button>
            </form>
        </div>
    );
}
