import { useState } from 'react';
import { speakText } from '../utils/textToSpeech';

export interface AppTheme {
    bg: string;
    text: string;
    description: string;
}

interface HighContrastSettingsProps {
    onNavigate: (view: 'landing' | 'login' | 'signup' | 'dashboard' | 'settings' | 'accounts' | 'history' | 'transfer' | 'payments' | 'topup' | 'request') => void;
    onApplyTheme: (theme: AppTheme) => void;
    currentTheme: AppTheme;
    textSize: number;
    onCycleTextSize: () => void;
}

const HighContrastSettings = ({ onNavigate, onApplyTheme, currentTheme, textSize, onCycleTextSize }: HighContrastSettingsProps) => {
    const [selectedBg, setSelectedBg] = useState(currentTheme.bg);
    const [selectedText, setSelectedText] = useState(currentTheme.text);

    // Read page aloud function
    const readPageAloud = () => {
        const pageText = `High Contrast Settings page. 
        Choose a high-contrast combination. Background choices are on the left, text choices on the right. 
        Background options: White, Black, Pale Yellow, Off-white. 
        Text options: Black, White, Dark Blue, Dark Gray. 
        Preview section shows how your selected combination will look. 
        Apply high contrast theme button to save your changes.`;
        speakText(pageText);
    };

    const backgrounds = [
        { name: 'White', value: '#ffffff', textColor: '#000000' },
        { name: 'Black', value: '#000000', textColor: '#ffffff' },
        { name: 'Pale Yellow', value: '#fef3c7', textColor: '#000000' },
        { name: 'Off-white', value: '#f8fafc', textColor: '#334155' }
    ];

    const texts = [
        { name: 'Black', value: '#000000' },
        { name: 'White', value: '#ffffff' },
        { name: 'Dark Blue', value: '#1e3a8a' },
        { name: 'Dark Gray', value: '#334155' }
    ];

    const handleApply = () => {
        onApplyTheme({
            bg: selectedBg,
            text: selectedText,
            description: 'Custom'
        });
        onNavigate('login'); // Return to login after applying
    };

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#ffffff',
            padding: '20px',
            fontFamily: "'Inter', sans-serif",
            fontSize: `${16 * textSize}px`
        }}>
            {/* Header */}
            <div style={{
                backgroundColor: '#2563eb',
                color: 'white',
                padding: '16px',
                textAlign: 'center',
                fontSize: '1.25em',
                fontWeight: 'bold',
                borderRadius: '8px',
                marginBottom: '40px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <span>High Contrast Settings</span>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                        onClick={onCycleTextSize}
                        style={{
                            padding: '8px 12px',
                            background: '#1e3a8a',
                            color: 'white',
                            border: '1px solid white',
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
                            border: '1px solid white',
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

            <div style={{ display: 'flex', gap: '40px', maxWidth: '1000px', margin: '0 auto', flexWrap: 'wrap' }}>
                {/* Preview Section */}
                <div style={{ flex: '1 1 300px' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '16px' }}>Preview</h3>
                    <div style={{
                        backgroundColor: selectedBg,
                        color: selectedText,
                        height: '300px',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2rem',
                        fontWeight: '500',
                        border: '1px solid #e2e8f0',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}>
                        Text
                    </div>
                </div>

                {/* Color Selection Section */}
                <div style={{ flex: '2 1 400px' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '8px' }}>Color selection</h3>
                    <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '32px' }}>
                        Choose a high-contrast combination. Background choices are on the left, text choices on the right.
                    </p>

                    <div style={{ display: 'flex', gap: '40px' }}>
                        {/* Background Options */}
                        <div style={{ flex: 1 }}>
                            <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '16px' }}>Background</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                {backgrounds.map((bg) => (
                                    <label key={bg.value} style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                                        <div style={{
                                            width: '40px',
                                            height: '40px',
                                            backgroundColor: bg.value,
                                            border: '1px solid #cbd5e1',
                                            borderRadius: '8px',
                                            boxShadow: selectedBg === bg.value ? '0 0 0 2px #2563eb' : 'none'
                                        }}
                                            onClick={() => setSelectedBg(bg.value)}
                                        />
                                        <div>
                                            <div style={{ fontWeight: '500', fontSize: '0.9rem' }}>{bg.name}</div>
                                            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Background</div>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Text Options */}
                        <div style={{ flex: 1 }}>
                            <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '16px' }}>Text</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                {texts.map((txt) => (
                                    <label key={txt.value} style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                                        <div style={{
                                            width: '40px',
                                            height: '40px',
                                            backgroundColor: txt.value,
                                            border: '1px solid #cbd5e1',
                                            borderRadius: '8px',
                                            boxShadow: selectedText === txt.value ? '0 0 0 2px #2563eb' : 'none'
                                        }}
                                            onClick={() => setSelectedText(txt.value)}
                                        />
                                        <div>
                                            <div style={{ fontWeight: '500', fontSize: '0.9rem' }}>{txt.name}</div>
                                            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Text</div>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div style={{ marginTop: '40px', textAlign: 'right' }}>
                        <button
                            onClick={handleApply}
                            style={{
                                backgroundColor: '#2563eb',
                                color: 'white',
                                padding: '12px 24px',
                                border: 'none',
                                borderRadius: '6px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                fontSize: '0.9rem'
                            }}
                        >
                            Apply high contrast theme
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Navigation */}
            <div style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                borderTop: '1px solid #e2e8f0',
                padding: '12px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                background: '#ffffff',
                boxShadow: '0 -4px 20px rgba(0,0,0,0.05)',
                fontSize: `${0.75 * textSize}em`,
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
                            fontWeight: item.name === 'Settings' ? '700' : '500',
                            padding: '8px',
                            background: item.name === 'Settings' ? '#2563eb' : 'transparent',
                            color: item.name === 'Settings' ? 'white' : '#64748b',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '4px'
                        }}
                        onClick={() => onNavigate(item.view as 'dashboard' | 'accounts' | 'history' | 'settings')}
                    >
                        {item.name}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HighContrastSettings;
