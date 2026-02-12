import { useEffect } from 'react';
import { type AppTheme } from './HighContrastSettings';

interface LandingPageProps {
    onNavigate: (view: 'landing' | 'login' | 'signup' | 'dashboard' | 'settings' | 'accounts' | 'history' | 'transfer' | 'payments' | 'topup' | 'request') => void;
    theme: AppTheme;
    textSize: number;
    onCycleTextSize: () => void;
}

const LandingPage = ({ onNavigate, theme: globalTheme, textSize, onCycleTextSize }: LandingPageProps) => {

    const theme = {
        bg: globalTheme.bg,
        text: globalTheme.text,
        muted: globalTheme.text === '#ffffff' ? '#cbd5e1' : '#64748b',
    };

    // Voice prompt function
    const speakWelcome = () => {
        if ('speechSynthesis' in window) {
            // Cancel any ongoing speech
            window.speechSynthesis.cancel();

            const utterance = new SpeechSynthesisUtterance(
                'Welcome to MyBank Ethiopia. Please speak your passphrase now.'
            );
            utterance.lang = 'en-US';
            utterance.rate = 0.9;
            utterance.pitch = 1;
            utterance.volume = 1;

            window.speechSynthesis.speak(utterance);
        }
    };

    // Try to play on mount (may be blocked by browser autoplay policy)
    useEffect(() => {
        speakWelcome();
    }, []);


    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: theme.bg,
            color: theme.text,
            fontFamily: "'Inter', sans-serif",
            fontSize: `${16 * textSize}px`,
            display: 'flex',
            flexDirection: 'column',
            position: 'relative'
        }}>

            {/* Top Bar matching the image style but with our controls */}
            <div style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {/* B Logo from image/app */}
                    <div style={{
                        width: '32px',
                        height: '32px',
                        background: '#0052cc',
                        borderRadius: '6px',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'bold',
                        fontSize: '0.9em'
                    }}>
                        B
                    </div>
                    <span style={{ fontWeight: '600', fontSize: '1em' }}>MyBank Voice</span>
                </div>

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
            </div>

            {/* Center Content: Red Mic Button */}
            <div style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column'
            }}>
                <button
                    onClick={() => {
                        speakWelcome();
                        // Small delay before navigation to let voice start
                        setTimeout(() => onNavigate('login'), 1000);
                    }}
                    style={{
                        width: '120px',
                        height: '120px',
                        borderRadius: '50%',
                        backgroundColor: '#ef4444', // Red-500
                        border: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        boxShadow: '0 0 0 10px rgba(239, 68, 68, 0.1)', // Ring effect
                        transition: 'transform 0.2s',
                        marginBottom: '24px'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    aria-label="Tap to speak or login"
                >
                    {/* Mic Icon SVG */}
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 14C14.2091 14 16 12.2091 16 10V5C16 2.79086 14.2091 1 12 1C9.79086 1 8 2.79086 8 5V10C8 12.2091 9.79086 14 12 14Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M19 10V12C19 15.866 15.866 19 12 19M5 10V12C5 15.866 8.13401 19 12 19M12 19V23M8 23H16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>

                <p style={{ color: theme.muted, fontSize: '1em', marginBottom: '24px' }}>Tap to login</p>

                <button
                    onClick={() => onNavigate('login')}
                    style={{
                        padding: '16px 48px',
                        backgroundColor: '#0052cc',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        fontWeight: 'bold',
                        fontSize: '1em',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s',
                        marginBottom: '16px'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#003d99'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#0052cc'}
                >
                    Log in
                </button>

                <button
                    onClick={speakWelcome}
                    style={{
                        padding: '12px 32px',
                        backgroundColor: '#10b981',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        fontWeight: '600',
                        fontSize: '0.9em',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#059669'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#10b981'}
                >
                    🔊 Play Voice
                </button>
            </div>

        </div>
    );
};

export default LandingPage;
