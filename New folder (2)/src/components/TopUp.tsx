import { useState } from 'react';
import { type AppTheme } from './HighContrastSettings';
import { speakText } from '../utils/textToSpeech';

interface TopUpProps {
    onNavigate?: (view: 'landing' | 'login' | 'signup' | 'dashboard' | 'settings' | 'accounts' | 'history' | 'transfer' | 'payments' | 'topup' | 'request') => void;
    theme: AppTheme;
    textSize: number;
    onCycleTextSize: () => void;
}

const TopUp = ({ theme: globalTheme, onNavigate, textSize, onCycleTextSize }: TopUpProps) => {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [selectedAmount, setSelectedAmount] = useState('');
    const [customAmount, setCustomAmount] = useState('');

    // Read page aloud function
    const readPageAloud = () => {
        const pageText = `Top-Up Page. Buy airtime or data. 
        Phone Number field. Enter the number to top up. 
        Quick Amount options: 10, 25, 50, 100, 200, 500 Ethiopian Birr. 
        Custom Amount field for other amounts. 
        Top Up Now button to complete purchase.`;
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
        inputBg: globalTheme.bg === '#000000' ? '#333' : '#f8fafc'
    };

    const quickAmounts = [10, 25, 50, 100, 200, 500];

    const finalAmount = customAmount || selectedAmount;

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
                    <button onClick={() => onNavigate?.('dashboard')} style={{ background: 'none', border: 'none', fontSize: '1.5em', cursor: 'pointer', color: theme.text }}>←</button>
                    <div>
                        <div style={{ fontWeight: 'bold', fontSize: '1em' }}>Top-Up</div>
                        <div style={{ fontSize: '0.8em', color: theme.muted }}>Buy airtime or data</div>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button onClick={onCycleTextSize} style={{ padding: '8px 12px', background: '#0052cc', color: 'white', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: 'pointer', fontSize: '0.8rem' }}>
                        Text size
                    </button>
                    <button onClick={readPageAloud} style={{ padding: '8px 12px', background: '#10b981', color: 'white', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: 'pointer', fontSize: '0.8rem' }}>
                        🔊 Read Page
                    </button>
                </div>
            </div>

            {/* Phone Number Input */}
            <div style={{ marginBottom: '32px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9em' }}>Phone Number</label>
                <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+251 9 0000 0000"
                    style={{
                        width: '100%',
                        padding: '16px',
                        borderRadius: '8px',
                        border: `1px solid ${theme.border}`,
                        backgroundColor: theme.inputBg,
                        fontSize: '1.2em',
                        color: theme.text
                    }}
                />
                <div style={{ marginTop: '8px', fontSize: '0.8em', color: theme.muted }}>
                    Enter the phone number to top up
                </div>
            </div>

            {/* Quick Amounts */}
            <div style={{ marginBottom: '32px' }}>
                <h3 style={{ fontSize: '1em', fontWeight: '600', marginBottom: '16px' }}>Quick Amounts</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                    {quickAmounts.map((amount) => (
                        <button
                            key={amount}
                            onClick={() => {
                                setSelectedAmount(amount.toString());
                                setCustomAmount('');
                            }}
                            style={{
                                padding: '20px',
                                background: selectedAmount === amount.toString() ? theme.primary : theme.cardBg,
                                color: selectedAmount === amount.toString() ? 'white' : theme.text,
                                border: `2px solid ${selectedAmount === amount.toString() ? theme.primary : theme.border}`,
                                borderRadius: '12px',
                                fontWeight: 'bold',
                                fontSize: '1.2em',
                                cursor: 'pointer'
                            }}
                        >
                            {amount}
                        </button>
                    ))}
                </div>
            </div>

            {/* Custom Amount */}
            <div style={{ marginBottom: '32px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9em' }}>Custom Amount (ETB)</label>
                <input
                    type="number"
                    value={customAmount}
                    onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setSelectedAmount('');
                    }}
                    placeholder="Enter custom amount"
                    style={{
                        width: '100%',
                        padding: '16px',
                        borderRadius: '8px',
                        border: `1px solid ${theme.border}`,
                        backgroundColor: theme.inputBg,
                        fontSize: '1.5em',
                        fontWeight: 'bold',
                        color: theme.text
                    }}
                />
            </div>

            {/* Summary */}
            {finalAmount && (
                <div style={{
                    background: theme.cardBg,
                    padding: '20px',
                    borderRadius: '12px',
                    marginBottom: '24px',
                    border: `1px solid ${theme.border}`
                }}>
                    <div style={{ fontSize: '0.85em', color: theme.muted, marginBottom: '8px' }}>Top-up Summary</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span>Phone Number:</span>
                        <span style={{ fontWeight: '600' }}>{phoneNumber || 'Not entered'}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Amount:</span>
                        <span style={{ fontWeight: 'bold', fontSize: '1.2em', color: theme.success }}>ETB {finalAmount}</span>
                    </div>
                </div>
            )}

            {/* Top Up Button */}
            <button
                disabled={!phoneNumber || !finalAmount}
                style={{
                    width: '100%',
                    padding: '18px',
                    background: (!phoneNumber || !finalAmount) ? theme.muted : theme.primary,
                    color: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    fontWeight: 'bold',
                    fontSize: '1.1em',
                    cursor: (!phoneNumber || !finalAmount) ? 'not-allowed' : 'pointer',
                    opacity: (!phoneNumber || !finalAmount) ? 0.5 : 1
                }}
            >
                Top Up Now - ETB {finalAmount || '0.00'}
            </button>

            {/* Bottom Navigation */}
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
                            fontWeight: '500',
                            padding: '8px',
                            background: 'transparent',
                            color: globalTheme.bg === '#000000' ? '#fff' : theme.muted,
                            borderRadius: '8px',
                            cursor: 'pointer'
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

export default TopUp;
