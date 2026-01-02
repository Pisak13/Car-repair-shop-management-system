import { Link, Outlet, useNavigate } from 'react-router-dom';
import { getUser, logout } from '../services/auth';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';

export default function AppLayout() {
    const user = getUser();
    const nav = useNavigate();
    const { t } = useTranslation();

    function setLang(lang) {
        i18n.changeLanguage(lang);
        localStorage.setItem('lang', lang);
    }

    function logoutNow() {
        logout();
        nav('/');
    }

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <aside style={{ width: 260, borderRight: '1px solid #ddd', padding: 16 }}>
                <h3>{t('appTitle')}</h3>

                {user ? (
                    <>
                        <p style={{ marginTop: 0 }}>
                            <b>{user.firstName} {user.lastName}</b><br />

                        </p>

                        {user.role === 'Customer' && (
                            <>
                                <h4 style={{ marginBottom: 6 }}>{t('customerPanel')}</h4>
                                <ul>
                                    <li><Link to="/dashboard">{t('dashboard')}</Link></li>
                                    <li><Link to="/my/vehicles">{t('myVehicles')}</Link></li>
                                    <li><Link to="/my/vehicles/add">{t('addVehicle')}</Link></li>
                                    <li><Link to="/my/workorders">{t('myWorkOrders')}</Link></li>
                                </ul>
                            </>
                        )}

                        {user.role === 'Mechanic' && (
                            <>
                                <h4 style={{ marginBottom: 6 }}>{t('mechanicPanel')}</h4>
                                <ul>
                                    <li><Link to="/dashboard">{t('dashboard')}</Link></li>
                                    <li><Link to="/vehicles">{t('allVehicles')}</Link></li>
                                    <li><Link to="/vehicles/add">{t('addVehicle')}</Link></li>
                                    <li><Link to="/workorders">{t('workOrders')}</Link></li>
                                    <li><Link to="/workorders/add">{t('addWorkOrder')}</Link></li>
                                    <li><Link to="/workorders/update">{t('updateWorkOrder')}</Link></li>
                                    <li><Link to="/assignments/add">{t('assignMechanic')}</Link></li>
                                </ul>

                            </>
                        )}

                        {user.role === 'Admin' && (
                            <>
                                <h4 style={{ marginBottom: 6 }}>{t('adminPanel')}</h4>
                                <ul>
                                    <li><Link to="/dashboard">{t('dashboard')}</Link></li>
                                    <li><Link to="/vehicles">{t('allVehicles')}</Link></li>
                                    <li><Link to="/vehicles/add">{t('addVehicle')}</Link></li>
                                    <li><Link to="/workorders">{t('workOrders')}</Link></li>
                                    <li><Link to="/workorders/add">{t('addWorkOrder')}</Link></li>
                                    <li><Link to="/workorders/update">{t('updateWorkOrder')}</Link></li>
                                    <li><Link to="/assignments/add">{t('assignMechanic')}</Link></li>
                                    <li><Link to="/admin/users">{t('users')}</Link></li>
                                    <li><Link to="/admin/users/add">{t('addUser')}</Link></li>
                                </ul>
                            </>
                        )}

                        <div style={{ marginTop: 16 }}>
                            <small>{t('language')}:</small><br />
                            <button onClick={() => setLang('pl')}>PL</button>
                            <button onClick={() => setLang('en')} style={{ marginLeft: 8 }}>EN</button>
                        </div>

                        <button onClick={logoutNow} style={{ marginTop: 12 }}>
                            {t('logout')}
                        </button>
                    </>
                ) : (
                    <ul>
                        <li><Link to="/">{t('login')}</Link></li>
                        <li><Link to="/register">{t('register')}</Link></li>
                    </ul>
                )}
            </aside>

            <main style={{ flex: 1, padding: 20 }}>
                <Outlet />
            </main>
        </div>
    );
}
