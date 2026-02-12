import { type AppTheme } from './HighContrastSettings';
import { speakText } from '../utils/textToSpeech';

interface AccountsProps {
    onNavigate?: (view: 'landing' | 'login' | 'signup' | 'dashboard' | 'settings' | 'accounts' | 'history' | 'transfer' | 'payments' | 'topup' | 'request') => void;
    theme: AppTheme;
    textSize: number;
    onCycleTextSize: () => void;
}

const Accounts = ({ theme: globalTheme, onNavigate, textSize, onCycleTextSize }: AccountsProps) => {

    // Read page aloud function
    const readPageAloud = () => {
        const pageText = `Accounts Page. Your bank accounts overview. 
        Primary Checking Account. Account number ending in 1234. 
        Current Balance: 45,250 Ethiopian Birr. Status: Active. 
        View Details button available. 
        Savings Account. Account number ending in 5678. 
        Current Balance: 128,500 Ethiopian Birr. Interest Rate: 3.5 percent annually. Status: Active. 
        View Details button available. 
        Fixed Deposit Account. Account number ending in 9012. 
        Current Balance: 250,000 Ethiopian Birr. Maturity Date: June 15, 2025. Interest Rate: 6 percent annually. Status: Locked. 
        View Details button available. 
        Add New Account button at bottom. 
        Navigation bar: Home, Payments, History, Settings.`;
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

    const accounts = [
        {
            type: 'Primary Checking',
            accountNumber: '****1234',
            balance: '45,250.00',
            status: 'Active',
            details: 'Daily transactions'
        },
        {
            type: 'Savings Account',
            accountNumber: '****5678',
            balance: '128,500.00',
            status: 'Active',
            details: '3.5% interest p.a.'
        },
        {
            type: 'Fixed Deposit',
            accountNumber: '****9012',
            balance: '250,000.00',
            status: 'Locked',
            details: 'Matures: Jun 15, 2025'
        }
    ];

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: theme.bg,
            color: theme.text,
            padding: '20px',
            fontFamily: "'Inter', sans-serif",
            fontSize: `${16 * textSize}px`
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
                </div>
            </div>

            {/* Page Title */}
            <div style={{ marginBottom: '30px' }}>
                <h1 style={{ fontSize: '1.5em', fontWeight: 'bold', marginBottom: '8px' }}>Your Accounts</h1>
                <p style={{ color: theme.muted }}>Manage and view all your bank accounts</p>
            </div>

            {/* Accounts List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '100px' }}>
                {accounts.map((account, i) => (
                    <div key={i} style={{
                        background: theme.cardBg,
                        padding: '24px',
                        borderRadius: '12px',
                        border: `1px solid ${theme.border}`
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                            <div>
                                <h3 style={{ fontSize: '1.1em', fontWeight: 'bold', marginBottom: '4px' }}>{account.type}</h3>
                                <p style={{ fontSize: '0.85em', color: theme.muted }}>{account.accountNumber}</p>
                            </div>
                            <span style={{
                                padding: '4px 12px',
                                background: account.status === 'Active' ? theme.success : '#f59e0b',
                                color: 'white',
                                borderRadius: '12px',
                                fontSize: '0.75em',
                                fontWeight: '600'
                            }}>
                                {account.status}
                            </span>
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <p style={{ fontSize: '0.8em', color: theme.muted, marginBottom: '4px' }}>Current Balance</p>
                            <p style={{ fontSize: '1.8em', fontWeight: 'bold', color: theme.text }}>ETB {account.balance}</p>
                        </div>

                        <p style={{ fontSize: '0.85em', color: theme.muted, marginBottom: '16px' }}>{account.details}</p>

                        <button style={{
                            width: '100%',
                            padding: '12px',
                            background: theme.buttonSecondary,
                            color: theme.buttonSecondaryText,
                            border: 'none',
                            borderRadius: '8px',
                            fontWeight: '600',
                            fontSize: '0.9em',
                            cursor: 'pointer'
                        }}>
                            View Details
                        </button>
                    </div>
                ))}

                {/* Add Account Button */}
                <button style={{
                    padding: '16px',
                    background: theme.primary,
                    color: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    fontWeight: 'bold',
                    fontSize: '1em',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                }}>
                    <span style={{ fontSize: '1.2em' }}>+</span> Add New Account
                </button>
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
                            fontWeight: item.name === 'Accounts' ? '700' : '500',
                            padding: '8px',
                            background: item.name === 'Accounts' && globalTheme.bg !== '#000000' ? theme.primary : 'transparent',
                            color: item.name === 'Accounts' && globalTheme.bg !== '#000000' ? 'white' : (globalTheme.bg === '#000000' ? '#fff' : theme.muted),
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

export default Accounts;
