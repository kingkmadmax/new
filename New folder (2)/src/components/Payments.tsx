import { useState } from 'react';
import { type AppTheme } from './HighContrastSettings';
import { speakText } from '../utils/textToSpeech';

interface PaymentsProps {
    onNavigate?: (view: 'landing' | 'login' | 'signup' | 'dashboard' | 'settings' | 'accounts' | 'history' | 'transfer' | 'payments' | 'topup' | 'request') => void;
    theme: AppTheme;
    textSize: number;
    onCycleTextSize: () => void;
}

const Payments = ({ theme: globalTheme, onNavigate, textSize, onCycleTextSize }: PaymentsProps) => {
    const [selectedCategory, setSelectedCategory] = useState('');
    const [amount, setAmount] = useState('');
    const [referenceNumber, setReferenceNumber] = useState('');

    // Read page aloud function
    const readPageAloud = () => {
        const pageText = `Payments Page. Pay bills and services. 
        Payment Categories: Utilities for electricity and water, Mobile for airtime and data, Internet for broadband bills, Education for school fees, Insurance for premiums, Government for taxes and fees. 
        Amount field. 
        Reference or Account Number field. 
        Pay Now button to complete payment.`;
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

    const paymentCategories = [
        { name: 'Utilities', icon: '⚡', description: 'Electricity, Water' },
        { name: 'Mobile', icon: '📱', description: 'Airtime, Data' },
        { name: 'Internet', icon: '🌐', description: 'Broadband Bills' },
        { name: 'Education', icon: '🎓', description: 'School Fees' },
        { name: 'Insurance', icon: '🛡️', description: 'Premiums' },
        { name: 'Government', icon: '🏛️', description: 'Taxes, Fees' }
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
                    <button onClick={() => onNavigate?.('dashboard')} style={{ background: 'none', border: 'none', fontSize: '1.5em', cursor: 'pointer', color: theme.text }}>←</button>
                    <div>
                        <div style={{ fontWeight: 'bold', fontSize: '1em' }}>Payments</div>
                        <div style={{ fontSize: '0.8em', color: theme.muted }}>Pay bills and services</div>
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

            {/* Payment Categories */}
            <div style={{ marginBottom: '32px' }}>
                <h3 style={{ fontSize: '1em', fontWeight: '600', marginBottom: '16px' }}>Select Category</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
                    {paymentCategories.map((category, i) => (
                        <div
                            key={i}
                            onClick={() => setSelectedCategory(category.name)}
                            style={{
                                padding: '20px',
                                background: selectedCategory === category.name ? theme.primary : theme.cardBg,
                                color: selectedCategory === category.name ? 'white' : theme.text,
                                borderRadius: '12px',
                                cursor: 'pointer',
                                textAlign: 'center',
                                border: `2px solid ${selectedCategory === category.name ? theme.primary : theme.border}`,
                                transition: 'all 0.2s'
                            }}
                        >
                            <div style={{ fontSize: '2em', marginBottom: '8px' }}>{category.icon}</div>
                            <div style={{ fontWeight: '600', fontSize: '0.9em', marginBottom: '4px' }}>{category.name}</div>
                            <div style={{ fontSize: '0.75em', opacity: 0.8 }}>{category.description}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Payment Form */}
            {selectedCategory && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ background: theme.cardBg, padding: '16px', borderRadius: '12px', border: `1px solid ${theme.border}` }}>
                        <div style={{ fontSize: '0.85em', color: theme.muted, marginBottom: '4px' }}>Selected Category</div>
                        <div style={{ fontWeight: 'bold', fontSize: '1.1em' }}>{selectedCategory}</div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9em' }}>Reference/Account Number</label>
                        <input
                            type="text"
                            value={referenceNumber}
                            onChange={(e) => setReferenceNumber(e.target.value)}
                            placeholder="Enter reference or account number"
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
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9em' }}>Amount (ETB)</label>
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

                    <button style={{
                        width: '100%',
                        padding: '18px',
                        background: theme.primary,
                        color: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        fontWeight: 'bold',
                        fontSize: '1.1em',
                        cursor: 'pointer'
                    }}>
                        Pay Now - ETB {amount || '0.00'}
                    </button>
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

export default Payments;
