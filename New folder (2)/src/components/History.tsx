import { type AppTheme } from './HighContrastSettings';
import { speakText } from '../utils/textToSpeech';

interface HistoryProps {
    onNavigate?: (view: 'landing' | 'login' | 'signup' | 'dashboard' | 'settings' | 'accounts' | 'history' | 'transfer' | 'payments' | 'topup' | 'request') => void;
    theme: AppTheme;
    textSize: number;
    onCycleTextSize: () => void;
}

const History = ({ theme: globalTheme, onNavigate, textSize, onCycleTextSize }: HistoryProps) => {

    // Read page aloud function
    const readPageAloud = () => {
        const pageText = `Transaction History Page. Your recent transactions. 
        Filter options: All, Income, Expenses. 
        Today's transactions: 
        Supermarket purchase, 10:23 AM, minus 450 birr. 
        Coffee Shop, 2:15 PM, minus 85 birr. 
        Yesterday's transactions: 
        Salary Transfer from Employer, plus 12,000 birr. 
        Electric Bill payment, minus 230 birr. 
        Mobile Top-up, minus 100 birr. 
        December 27 transactions: 
        Restaurant payment, minus 320 birr. 
        Online Shopping, minus 1,250 birr. 
        December 26 transactions: 
        ATM Withdrawal, minus 2,000 birr. 
        Grocery Store, minus 680 birr. 
        Navigation bar: Home, Accounts, History, Settings.`;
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
        success: '#10b981',
        expense: '#ef4444'
    };

    const transactions = [
        {
            date: 'Today',
            items: [
                { title: 'Supermarket', time: '10:23 AM', amount: '-450.00', type: 'expense', category: 'Shopping' },
                { title: 'Coffee Shop', time: '2:15 PM', amount: '-85.00', type: 'expense', category: 'Food & Drink' }
            ]
        },
        {
            date: 'Yesterday',
            items: [
                { title: 'Salary Transfer', time: 'From Employer', amount: '+12,000.00', type: 'income', category: 'Salary' },
                { title: 'Electric Bill', time: '3:45 PM', amount: '-230.00', type: 'expense', category: 'Utilities' },
                { title: 'Mobile Top-up', time: '6:20 PM', amount: '-100.00', type: 'expense', category: 'Mobile' }
            ]
        },
        {
            date: 'Dec 27',
            items: [
                { title: 'Restaurant', time: '7:30 PM', amount: '-320.00', type: 'expense', category: 'Food & Drink' },
                { title: 'Online Shopping', time: '11:15 AM', amount: '-1,250.00', type: 'expense', category: 'Shopping' }
            ]
        },
        {
            date: 'Dec 26',
            items: [
                { title: 'ATM Withdrawal', time: '9:00 AM', amount: '-2,000.00', type: 'expense', category: 'Cash' },
                { title: 'Grocery Store', time: '4:30 PM', amount: '-680.00', type: 'expense', category: 'Shopping' }
            ]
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
            <div style={{ marginBottom: '24px' }}>
                <h1 style={{ fontSize: '1.5em', fontWeight: 'bold', marginBottom: '8px' }}>Transaction History</h1>
                <p style={{ color: theme.muted }}>Your recent transactions</p>
            </div>

            {/* Filter Buttons */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', overflowX: 'auto' }}>
                {['All', 'Income', 'Expenses'].map((filter, i) => (
                    <button key={i} style={{
                        padding: '8px 20px',
                        background: i === 0 ? theme.primary : theme.buttonSecondary,
                        color: i === 0 ? 'white' : theme.buttonSecondaryText,
                        border: 'none',
                        borderRadius: '20px',
                        fontWeight: '600',
                        fontSize: '0.85em',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap'
                    }}>
                        {filter}
                    </button>
                ))}
            </div>

            {/* Transaction List */}
            <div style={{ marginBottom: '100px' }}>
                {transactions.map((group, groupIndex) => (
                    <div key={groupIndex} style={{ marginBottom: '32px' }}>
                        <h3 style={{ fontSize: '0.9em', fontWeight: '600', color: theme.muted, marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            {group.date}
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {group.items.map((transaction, i) => (
                                <div key={i} style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '16px',
                                    background: theme.cardBg,
                                    borderRadius: '12px',
                                    border: `1px solid ${theme.border}`
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                        <div style={{
                                            width: '40px',
                                            height: '40px',
                                            background: transaction.type === 'income' ? theme.success : theme.buttonSecondary,
                                            borderRadius: '10px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: transaction.type === 'income' ? 'white' : theme.buttonSecondaryText,
                                            fontSize: '1.2em'
                                        }}>
                                            {transaction.type === 'income' ? '↓' : '↑'}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: '600', fontSize: '0.95em', marginBottom: '2px' }}>{transaction.title}</div>
                                            <div style={{ fontSize: '0.8em', color: theme.muted }}>{transaction.time} • {transaction.category}</div>
                                        </div>
                                    </div>
                                    <div style={{
                                        fontWeight: 'bold',
                                        fontSize: '1em',
                                        color: transaction.type === 'income' ? theme.success : theme.text
                                    }}>
                                        {transaction.amount}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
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
                            fontWeight: item.name === 'History' ? '700' : '500',
                            padding: '8px',
                            background: item.name === 'History' && globalTheme.bg !== '#000000' ? theme.primary : 'transparent',
                            color: item.name === 'History' && globalTheme.bg !== '#000000' ? 'white' : (globalTheme.bg === '#000000' ? '#fff' : theme.muted),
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

export default History;
