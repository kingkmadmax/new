import { type AppTheme } from './HighContrastSettings';
import { speakText } from '../utils/textToSpeech';

interface DashboardProps {
    onNavigate?: (view: 'landing' | 'login' | 'signup' | 'dashboard' | 'settings' | 'accounts' | 'history' | 'transfer' | 'payments' | 'topup' | 'request') => void;
    theme: AppTheme;
    textSize: number;
    onCycleTextSize: () => void;
}

const Dashboard = ({ theme: globalTheme, onNavigate, textSize, onCycleTextSize }: DashboardProps) => {

    // Read page aloud function
    const readPageAloud = () => {
        const pageText = `Dashboard. Good morning, Abebe. Here's your financial summary. 
        Total Balance: 45,250 Ethiopian Birr. Income: plus 12,400. Expense: minus 3,200. 
        Quick Actions section. Transfer, Payments, Top-up, Request buttons available. 
        Recent Activity. Supermarket, Today 10:23 AM, minus 450 birr. 
        Salary Transfer, Yesterday, plus 12,000 birr. 
        Electric Bill, Yesterday, minus 230 birr. 
        Mobile Card, December 24, minus 100 birr. 
        Navigation bar at bottom: Home, Payments, History, Settings.`;
        speakText(pageText);
    };

    const theme = {
        bg: globalTheme.bg,
        text: globalTheme.text,
        primary: '#0052cc',
        cardBg: globalTheme.bg === '#000000' ? '#1e293b' : '#ecf4ff',
        buttonPrimary: '#0052cc',
        buttonPrimaryText: '#ffffff',
        buttonSecondary: globalTheme.bg === '#000000' ? '#334155' : '#e0f2fe',
        buttonSecondaryText: globalTheme.bg === '#000000' ? '#ffffff' : '#0052cc',
        border: '#e2e8f0',
        muted: globalTheme.text === '#ffffff' ? '#cbd5e1' : '#64748b',
        success: '#10b981'
    };

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: theme.bg,
            color: theme.text,
            padding: '20px',
            fontFamily: "'Inter', sans-serif",
            fontSize: `${16 * textSize}px`,
            paddingBottom: '100px'
        }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', background: theme.primary, borderRadius: '8px', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2em' }}>B</div>
                    <div>
                        <div style={{ fontWeight: 'bold', fontSize: '1em' }}>MyBank</div>
                        <div style={{ fontSize: '0.8em', color: theme.muted }}>Ethiopia</div>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button
                        onClick={onCycleTextSize}
                        style={{
                            padding: '8px 12px',
                            background: '#0052cc',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            fontSize: '0.8rem'
                        }}
                    >
                        Text size
                    </button>
                    <button
                        onClick={readPageAloud}
                        style={{
                            padding: '8px 12px',
                            background: '#10b981',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            fontSize: '0.8rem'
                        }}
                    >
                        🔊 Read Page
                    </button>
                    <div style={{ width: '40px', height: '40px', background: theme.cardBg, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: '1.2em' }}>👤</span>
                    </div>
                </div>
            </div>

            {/* Welcome */}
            <div style={{ marginBottom: '30px' }}>
                <h1 style={{ fontSize: '1.5em', fontWeight: 'bold', marginBottom: '8px' }}>Good morning, Abebe</h1>
                <p style={{ color: theme.muted }}>Here's your financial summary</p>
            </div>

            {/* Balance Card */}
            <div style={{
                background: theme.primary,
                color: 'white',
                padding: '24px',
                borderRadius: '16px',
                marginBottom: '30px',
                boxShadow: '0 10px 25px -5px rgba(0, 82, 204, 0.3)'
            }}>
                <div style={{ fontSize: '0.9em', opacity: 0.9, marginBottom: '8px' }}>Total Balance</div>
                <div style={{ fontSize: '2.5em', fontWeight: 'bold', marginBottom: '20px' }}>ETB 45,250.00</div>
                <div style={{ display: 'flex', gap: '20px' }}>
                    <div>
                        <div style={{ fontSize: '0.8em', opacity: 0.8 }}>Income</div>
                        <div style={{ fontWeight: '600' }}>+12,400</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '0.8em', opacity: 0.8 }}>Expense</div>
                        <div style={{ fontWeight: '600' }}>-3,200</div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div style={{ marginBottom: '30px' }}>
                <h2 style={{ fontSize: '1.1em', fontWeight: 'bold', marginBottom: '16px' }}>Quick Actions</h2>
                <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '10px' }}>
                    {[
                        { name: 'Transfer', view: 'transfer' },
                        { name: 'Payments', view: 'payments' },
                        { name: 'Top-up', view: 'topup' },
                        { name: 'Request', view: 'request' }
                    ].map((action, i) => (
                        <button
                            key={i}
                            onClick={() => onNavigate?.(action.view as 'transfer' | 'payments' | 'topup' | 'request')}
                            style={{
                                flex: '0 0 auto',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '8px',
                                background: theme.cardBg,
                                border: 'none',
                                padding: '16px',
                                borderRadius: '12px',
                                minWidth: '80px',
                                color: theme.text,
                                cursor: 'pointer'
                            }}>
                            <div style={{ width: '40px', height: '40px', background: theme.buttonSecondary, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: theme.buttonSecondaryText }}>
                                ★
                            </div>
                            <span style={{ fontSize: '0.9em', fontWeight: '500' }}>{action.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Recent Activity */}
            <div style={{ marginBottom: '30px' }}>
                <h2 style={{ fontSize: '1.1em', fontWeight: 'bold', marginBottom: '16px' }}>Recent Activity</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {[
                        { title: 'Supermarket', date: 'Today, 10:23 AM', amount: '-450.00', type: 'expense' },
                        { title: 'Salary Transfer', date: 'Yesterday', amount: '+12,000.00', type: 'income' },
                        { title: 'Electric Bill', date: 'Yesterday', amount: '-230.00', type: 'expense' },
                        { title: 'Mobile Card', date: 'Dec 24', amount: '-100.00', type: 'expense' }
                    ].map((item, i) => (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: theme.cardBg, borderRadius: '12px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                <div style={{ width: '40px', height: '40px', background: theme.buttonSecondary, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: theme.buttonSecondaryText }}>
                                    {item.type === 'income' ? '↓' : '↑'}
                                </div>
                                <div>
                                    <div style={{ fontWeight: '600', fontSize: '0.95em' }}>{item.title}</div>
                                    <div style={{ fontSize: '0.8em', color: theme.muted }}>{item.date}</div>
                                </div>
                            </div>
                            <div style={{ fontWeight: 'bold', color: item.type === 'income' ? theme.success : theme.text }}>
                                {item.amount}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer Navigation */}
            <div style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                borderTop: `1px solid ${theme.border}`,
                padding: '12px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                background: globalTheme.bg === '#000000' ? '#000' : '#ffffff',
                boxShadow: '0 -4px 20px rgba(0,0,0,0.05)',
                fontSize: '0.75em',
                zIndex: 10
            }}>
                {[
                    { name: 'Home', view: 'dashboard' },
                    { name: 'Accounts', view: 'accounts' },
                    { name: 'History', view: 'history' },
                    { name: 'Settings', view: 'settings' }
                ].map((item, i) => (
                    <div
                        key={i}
                        style={{
                            flex: 1,
                            textAlign: 'center',
                            fontWeight: i === 0 ? '700' : '500',
                            padding: '8px',
                            background: i === 0 && globalTheme.bg !== '#000000' ? theme.primary : 'transparent',
                            color: i === 0 && globalTheme.bg !== '#000000' ? 'white' : (globalTheme.bg === '#000000' ? '#fff' : theme.muted),
                            borderRadius: '8px',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '4px'
                        }}
                        onClick={() => onNavigate?.(item.view as 'dashboard' | 'accounts' | 'history' | 'settings')}
                    >
                        {item.name}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
