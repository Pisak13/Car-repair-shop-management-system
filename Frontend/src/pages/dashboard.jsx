import { useTranslation } from 'react-i18next';

export default function Dashboard() {
    const { t } = useTranslation();

    return (
        <div style={{ maxWidth: 900, margin: '30px auto' }}>
            <h1>{t('appTitle')}</h1>

        </div>
    );
}
