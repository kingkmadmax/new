import { useState } from 'react';
import { type AppTheme } from './HighContrastSettings';
import { speakText } from '../utils/textToSpeech';

interface TransferProps {
    onNavigate?: (view: 'landing' | 'login' | 'signup' | 'dashboard' | 'settings' | 'accounts' | 'history' | 'transfer' | 'payments' | 'topup' | 'request') => void;
    theme: AppTheme;
    textSize: number;
    onCycleTextSize: () => void;
}

const Transfer = ({ theme: globalTheme, onNavigate, textSize, onCycleTextSize }: TransferProps) => {
    const [step, setStep] = useState(1);
    const [amount, setAmount] = useState('');
    const [recipientAccount, setRecipientAccount] = useState('');
    const [recipientName, setRecipientName] = useState('');
    const [note, setNote] = useState('');

    // Read page aloud function
    const readPageAloud = () => {
        let pageText = "";
        if (step === 1) {
            pageText = `Transfer Money - Step 1. Select Recipient. 
            From Account: Primary Checking, ending in 1234. Available Balance: 45,250 Ethiopian Birr. 
            Recipient Account Number field. 
            Recipient Name field. 
            Next button to enter amount. 
            Recent Recipients section shows: Abebe Kebede, Tigist Alemu, Dawit Haile.`;
        } else {
            pageText = `Transfer Money - Step 2. Enter Amount. 
            Sending to: ${recipientName} (${recipientAccount}). 
            Amount to Transfer field. 
            Note or Reference field, optional. 
            Back button to change recipient. 
            Transfer button to complete transaction.`;
        }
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

    const recentRecipients = [
        { name: 'Abebe Kebede', account: '****5678' },
        { name: 'Tigist Alemu', account: '****9012' },
        { name: 'Dawit Haile', account: '****3456' }
    ];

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
                    <button onClick={() => {
                        if (step === 2) setStep(1);
                        else onNavigate?.('dashboard');
                    }} style={{ background: 'none', border: 'none', fontSize: '1.5em', cursor: 'pointer', color: theme.text }}>←</button>
                    <div>
                        <div style={{ fontWeight: 'bold', fontSize: '1em' }}>Transfer Money</div>
                        <div style={{ fontSize: '0.8em', color: theme.muted }}>Step {step} of 2</div>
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

            {/* Progress Bar */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
                <div style={{ flex: 1, height: '4px', background: theme.primary, borderRadius: '2px' }}></div>
                <div style={{ flex: 1, height: '4px', background: step === 2 ? theme.primary : theme.border, borderRadius: '2px' }}></div>
            </div>

            {step === 1 ? (
                /* Step 1: Recipient */
                <div>
                    <div style={{ background: theme.cardBg, padding: '20px', borderRadius: '12px', marginBottom: '24px', border: `1px solid ${theme.border}` }}>
                        <div style={{ fontSize: '0.85em', color: theme.muted, marginBottom: '8px' }}>From Account</div>
                        <div style={{ fontWeight: 'bold', fontSize: '1.1em', marginBottom: '4px' }}>Primary Checking ****1234</div>
                        <div style={{ fontSize: '0.9em', color: theme.muted }}>Available: <span style={{ color: theme.success, fontWeight: '600' }}>ETB 45,250.00</span></div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9em' }}>Recipient Account Number</label>
                            <input
                                type="text"
                                value={recipientAccount}
                                onChange={(e) => setRecipientAccount(e.target.value)}
                                placeholder="Enter account number"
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
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9em' }}>Recipient Name</label>
                            <input
                                type="text"
                                value={recipientName}
                                onChange={(e) => setRecipientName(e.target.value)}
                                placeholder="Enter recipient name"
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

                        <button
                            disabled={!recipientAccount || !recipientName}
                            onClick={() => setStep(2)}
                            style={{
                                width: '100%',
                                padding: '18px',
                                background: (!recipientAccount || !recipientName) ? theme.muted : theme.primary,
                                color: 'white',
                                border: 'none',
                                borderRadius: '12px',
                                fontWeight: 'bold',
                                fontSize: '1.1em',
                                cursor: (!recipientAccount || !recipientName) ? 'not-allowed' : 'pointer',
                                opacity: (!recipientAccount || !recipientName) ? 0.6 : 1
                            }}>
                            Next
                        </button>
                    </div>

                    <h3 style={{ fontSize: '1em', fontWeight: '600', marginBottom: '16px' }}>Recent Recipients</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {recentRecipients.map((recipient, i) => (
                            <div key={i} style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '16px',
                                background: theme.cardBg,
                                borderRadius: '12px',
                                cursor: 'pointer',
                                border: `1px solid ${theme.border}`
                            }}
                                onClick={() => {
                                    setRecipientAccount(recipient.account);
                                    setRecipientName(recipient.name);
                                }}
                            >
                                <div>
                                    <div style={{ fontWeight: '600', fontSize: '0.95em' }}>{recipient.name}</div>
                                    <div style={{ fontSize: '0.8em', color: theme.muted }}>{recipient.account}</div>
                                </div>
                                <div style={{ fontSize: '1.2em', color: theme.muted }}>→</div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                /* Step 2: Amount */
                <div>
                    <div style={{ background: theme.cardBg, padding: '20px', borderRadius: '12px', marginBottom: '24px', border: `1px solid ${theme.border}` }}>
                        <div style={{ fontSize: '0.85em', color: theme.muted, marginBottom: '8px' }}>Recipient</div>
                        <div style={{ fontWeight: 'bold', fontSize: '1.1em', marginBottom: '4px' }}>{recipientName}</div>
                        <div style={{ fontSize: '0.9em', color: theme.muted }}>{recipientAccount}</div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9em' }}>Amount (ETB)</label>
                            <input
                                type="number"
                                autoFocus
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
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9em' }}>Note (Optional)</label>
                            <textarea
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                                placeholder="Add a note or reference"
                                style={{
                                    width: '100%',
                                    padding: '16px',
                                    borderRadius: '8px',
                                    border: `1px solid ${theme.border}`,
                                    backgroundColor: theme.inputBg,
                                    fontSize: '1em',
                                    color: theme.text,
                                    minHeight: '80px',
                                    fontFamily: 'inherit'
                                }}
                            />
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button
                                onClick={() => setStep(1)}
                                style={{
                                    flex: 1,
                                    padding: '18px',
                                    background: 'transparent',
                                    color: theme.text,
                                    border: `1px solid ${theme.border}`,
                                    borderRadius: '12px',
                                    fontWeight: 'bold',
                                    fontSize: '1.1em',
                                    cursor: 'pointer'
                                }}>
                                Back
                            </button>
                            <button
                                disabled={!amount}
                                style={{
                                    flex: 2,
                                    padding: '18px',
                                    background: !amount ? theme.muted : theme.primary,
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '12px',
                                    fontWeight: 'bold',
                                    fontSize: '1.1em',
                                    cursor: !amount ? 'not-allowed' : 'pointer',
                                    opacity: !amount ? 0.6 : 1
                                }}>
                                Transfer ETB {amount || '0.00'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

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

export default Transfer;
