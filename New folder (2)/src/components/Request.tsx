import { useState } from 'react';
import { type AppTheme } from './HighContrastSettings';
import { speakText } from '../utils/textToSpeech';

interface RequestProps {
    onNavigate?: (view: 'landing' | 'login' | 'signup' | 'dashboard' | 'settings' | 'accounts' | 'history' | 'transfer' | 'payments' | 'topup' | 'request') => void;
    theme: AppTheme;
    textSize: number;
    onCycleTextSize: () => void;
}

const Request = ({ theme: globalTheme, onNavigate, textSize, onCycleTextSize }: RequestProps) => {
    const [amount, setAmount] = useState('');
    const [fromName, setFromName] = useState('');
    const [fromPhone, setFromPhone] = useState('');
    const [reason, setReason] = useState('');

    // Read page aloud function
    const readPageAloud = () => {
        const pageText = `Request Money Page. Request payment from someone. 
        Amount to Request field in Ethiopian Birr. 
        Request From Name field. 
        Phone Number or Email field. 
        Reason for Request field, optional. 
        Send Request button to send payment request.`;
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
                        <div style={{ fontWeight: 'bold', fontSize: '1em' }}>Request Money</div>
                        <div style={{ fontSize: '0.8em', color: theme.muted }}>Request payment from someone</div>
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

            {/* Info Box */}
            <div style={{
                background: theme.cardBg,
                padding: '16px',
                borderRadius: '12px',
                marginBottom: '32px',
                border: `1px solid ${theme.border}`
            }}>
                <div style={{ fontSize: '0.9em', lineHeight: '1.6' }}>
                    💡 Send a payment request to anyone. They'll receive a notification with your request details and can pay directly from their account.
                </div>
            </div>

            {/* Request Form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9em' }}>Amount to Request (ETB)</label>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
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

                <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9em' }}>Request From (Name)</label>
                    <input
                        type="text"
                        value={fromName}
                        onChange={(e) => setFromName(e.target.value)}
                        placeholder="Enter person's name"
                        style={{
                            width: '100%',
                            padding: '16px',
                            borderRadius: '8px',
                            border: `1px solid ${theme.border}`,
                            backgroundColor: theme.inputBg,
                            fontSize: '1em',
                            color: theme.text
                        }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9em' }}>Phone Number or Email</label>
                    <input
                        type="text"
                        value={fromPhone}
                        onChange={(e) => setFromPhone(e.target.value)}
                        placeholder="+251 9 0000 0000 or email@example.com"
                        style={{
                            width: '100%',
                            padding: '16px',
                            borderRadius: '8px',
                            border: `1px solid ${theme.border}`,
                            backgroundColor: theme.inputBg,
                            fontSize: '1em',
                            color: theme.text
                        }}
                    />
                    <div style={{ marginTop: '8px', fontSize: '0.8em', color: theme.muted }}>
                        We'll send the request to this contact
                    </div>
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9em' }}>Reason for Request (Optional)</label>
                    <textarea
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="e.g., Dinner split, Loan repayment, etc."
                        style={{
                            width: '100%',
                            padding: '16px',
                            borderRadius: '8px',
                            border: `1px solid ${theme.border}`,
                            backgroundColor: theme.inputBg,
                            fontSize: '1em',
                            color: theme.text,
                            minHeight: '100px',
                            fontFamily: 'inherit'
                        }}
                    />
                </div>

                {/* Summary */}
                {amount && fromName && fromPhone && (
                    <div style={{
                        background: theme.cardBg,
                        padding: '20px',
                        borderRadius: '12px',
                        border: `1px solid ${theme.border}`
                    }}>
                        <div style={{ fontSize: '0.85em', color: theme.muted, marginBottom: '12px' }}>Request Summary</div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <span>Requesting from:</span>
                            <span style={{ fontWeight: '600' }}>{fromName}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <span>Contact:</span>
                            <span style={{ fontWeight: '600', fontSize: '0.9em' }}>{fromPhone}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '12px', borderTop: `1px solid ${theme.border}` }}>
                            <span>Amount:</span>
                            <span style={{ fontWeight: 'bold', fontSize: '1.3em', color: theme.success }}>ETB {amount}</span>
                        </div>
                    </div>
                )}

                <button
                    disabled={!amount || !fromName || !fromPhone}
                    style={{
                        width: '100%',
                        padding: '18px',
                        background: (!amount || !fromName || !fromPhone) ? theme.muted : theme.primary,
                        color: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        fontWeight: 'bold',
                        fontSize: '1.1em',
                        cursor: (!amount || !fromName || !fromPhone) ? 'not-allowed' : 'pointer',
                        opacity: (!amount || !fromName || !fromPhone) ? 0.5 : 1
                    }}
                >
                    Send Request
                </button>
            </div>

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

export default Request;
