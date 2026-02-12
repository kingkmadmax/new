import { useState } from 'react';
import { speakText } from '../utils/textToSpeech';
import { type AppTheme } from './HighContrastSettings';

interface LoginProps {
    onNavigate: (view: 'landing' | 'login' | 'signup' | 'dashboard' | 'settings' | 'accounts' | 'history' | 'transfer' | 'payments' | 'topup' | 'request') => void;
    theme: AppTheme;
    textSize: number;
    onCycleTextSize: () => void;
}

const Login = ({ onNavigate, theme: globalTheme, textSize, onCycleTextSize }: LoginProps) => {
    // Local state
    const [showPassword, setShowPassword] = useState(false);

    // Read page aloud function
    const readPageAloud = () => {
        const pageText = `Login Page. Login to your account. Secure sign-in using your email or phone number and password, with optional biometric quick login. 
        Email or phone number field. This is the contact you used to open your account. 
        Password field with show password button. Use at least 8 characters. Do not share your password with anyone. 
        Login button. 
        Quick login with biometrics section. We automatically detect Face ID or fingerprint on this device. You can turn biometrics on or off later in Settings. 
        Login with Face ID button. Login with fingerprint button. 
        Forgot password link. 
        Create account link at bottom.`;
        speakText(pageText);
    };

    const theme = {
        bg: globalTheme.bg,
        text: globalTheme.text,
        primary: '#0052cc', // Keeping standard brand color for now, could be dynamic
        primaryText: '#ffffff',
        border: '#e2e8f0',
        inputBg: globalTheme.bg === '#000000' ? '#333' : '#f8fafc', // Simple dark mode check
        muted: globalTheme.text === '#ffffff' ? '#cbd5e1' : '#333333'
    };

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#ffffff',
            padding: '40px 20px',
            fontFamily: "'Inter', sans-serif"
        }}>
            {/* Top Header Section */}
            <div style={{ maxWidth: '800px', margin: '0 auto 40px auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
                    <div>
                        <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px', color: '#0f172a' }}>Inclusive Mobile Banking</h1>
                        <p style={{ color: '#64748b', fontSize: '14px', maxWidth: '400px', lineHeight: '1.5' }}>
                            Login screen with high contrast, large touch targets, and voice-over support
                        </p>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                            onClick={onCycleTextSize}
                            style={{
                                padding: '8px 16px',
                                background: '#0052cc',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                fontWeight: '600',
                                cursor: 'pointer'
                            }}
                        >
                            Increase text size
                        </button>

                        <button
                            onClick={readPageAloud}
                            style={{ padding: '8px 16px', background: '#10b981', color: 'white', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: 'pointer' }}
                        >
                            🔊 Read Page Aloud
                        </button>
                        <button onClick={() => onNavigate('settings')} style={{ padding: '8px 16px', background: '#e0f2fe', color: '#0284c7', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: 'pointer' }}>
                            High contrast
                        </button>
                    </div>
                </div>
                <p style={{ marginTop: '20px', fontSize: '12px', color: '#94a3b8' }}>
                    All labels are clear and read out in a logical order for screen readers. Buttons are large and easy to tap.
                </p>
            </div>

            {/* Mobile UI Mockup */}
            <div style={{
                width: '100%',
                maxWidth: '400px',
                margin: '0 auto',
                backgroundColor: theme.bg,
                color: theme.text,
                borderRadius: '8px',
                boxShadow: '0 4px 60px rgba(0,0,0,0.1)',
                overflow: 'hidden',
                fontSize: `${16 * textSize}px`,
                border: '1px solid #e2e8f0'
            }}>
                {/* Internal Layout */}
                <div style={{ padding: '30px 24px' }}>

                    {/* Header Info */}
                    <div style={{ marginBottom: '30px' }}>
                        <h2 style={{ fontSize: '1.25em', fontWeight: 'bold', marginBottom: '8px' }}>Login Page</h2>
                        <p style={{ fontSize: '0.875em', color: theme.muted }}>Login to your account</p>
                        <p style={{ fontSize: '0.875em', color: theme.muted, marginTop: '10px', lineHeight: '1.5' }}>
                            Secure sign-in using your email or phone number and password, with optional biometric quick login.
                        </p>
                    </div>

                    {/* Branding Card */}
                    <div style={{ background: globalTheme.bg === '#000000' ? '#333' : '#f8fafc', padding: '12px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '30px' }}>
                        <div style={{ width: '32px', height: '32px', background: '#0052cc', borderRadius: '6px', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>B</div>
                        <div>
                            <div style={{ fontWeight: 'bold', fontSize: '0.9em' }}>MyBank Ethiopia</div>
                            <div style={{ fontSize: '0.75em', color: theme.muted }}>Login</div>
                        </div>
                    </div>

                    {/* Big Logo */}
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '30px' }}>
                        <div style={{ width: '80px', height: '80px', background: '#0052cc', borderRadius: '12px', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px', fontWeight: 'bold' }}>B</div>
                    </div>

                    <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                        <h3 style={{ fontSize: '1.25em', fontWeight: 'bold', marginBottom: '8px' }}>Login to your account</h3>
                        <p style={{ fontSize: '0.875em', color: theme.muted }}>Use your registered email or Ethiopian phone number.</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9em' }}>Email or phone number</label>
                            <input
                                type="text"
                                placeholder="example@bank.et or +251 9 0000 0000"
                                style={{
                                    width: '100%',
                                    padding: '16px',
                                    borderRadius: '6px',
                                    border: `1px solid ${theme.border}`,
                                    backgroundColor: theme.inputBg,
                                    fontSize: '1em',
                                    color: theme.text
                                }}
                            />
                            <div style={{ marginTop: '8px', fontSize: '0.75em', color: theme.muted }}>
                                This is the contact you used to open your account.
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9em' }}>Password</label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    style={{
                                        width: '100%',
                                        padding: '16px',
                                        borderRadius: '6px',
                                        border: `1px solid ${theme.border}`,
                                        backgroundColor: theme.inputBg,
                                        fontSize: '1em',
                                        color: theme.text
                                    }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{
                                        position: 'absolute',
                                        right: '16px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        background: 'none',
                                        border: 'none',
                                        color: '#0052cc',
                                        fontWeight: '600',
                                        cursor: 'pointer',
                                        fontSize: '0.875em'
                                    }}
                                >
                                    {showPassword ? 'Hide' : 'Show password'}
                                </button>
                            </div>
                            <div style={{ marginTop: '8px', fontSize: '0.75em', color: theme.muted }}>
                                Use at least 8 characters. Do not share your password with anyone.
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => onNavigate('dashboard')}
                            style={{
                                width: '100%',
                                padding: '16px',
                                backgroundColor: '#0052cc',
                                color: 'white',
                                border: 'none',
                                borderRadius: '8px',
                                fontWeight: 'bold',
                                fontSize: '1em',
                                cursor: 'pointer',
                                marginTop: '10px'
                            }}>
                            Login
                        </button>
                    </form>

                    {/* Biometrics */}
                    <div style={{ marginTop: '30px' }}>
                        <h4 style={{ fontSize: '0.9em', fontWeight: 'bold', marginBottom: '8px' }}>Quick login with biometrics</h4>
                        <p style={{ fontSize: '0.8em', color: theme.muted, marginBottom: '16px' }}>
                            We automatically detect Face ID or fingerprint on this device. You can turn biometrics on or off later in Settings {'>'} Profile.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <button onClick={() => onNavigate('dashboard')} style={{ width: '100%', padding: '16px', background: '#ecf4ff', color: '#0052cc', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>
                                Login with Face ID
                            </button>
                            <button onClick={() => onNavigate('dashboard')} style={{ width: '100%', padding: '16px', background: '#ecf4ff', color: '#0052cc', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>
                                Login with fingerprint
                            </button>
                        </div>
                    </div>

                    <div style={{ textAlign: 'center', margin: '24px 0' }}>
                        <a href="#" style={{ color: '#0052cc', textDecoration: 'none', fontWeight: '600', fontSize: '0.9em' }}>Forgot password?</a>
                    </div>

                    {/* Info Box */}
                    <div style={{ background: '#ecf4ff', padding: '20px', borderRadius: '8px', marginBottom: '24px' }}>
                        <h4 style={{ fontSize: '0.9em', fontWeight: 'bold', marginBottom: '8px', color: '#0f172a' }}>Voice-over and screen reader</h4>
                        <p style={{ fontSize: '0.8em', color: '#475569', marginBottom: '20px', lineHeight: '1.5' }}>
                            Screen readers will read: "Login to your account. Logo. Email or phone number field. Password field with show password button. Login button. Quick login with biometrics section with Face ID and fingerprint buttons. Forgot password link. Create account link at bottom."
                        </p>
                        <button style={{ width: '100%', padding: '12px', background: 'transparent', border: '1px solid #0052cc', borderRadius: '6px', color: '#0052cc', fontWeight: '600' }}>
                            Read this screen aloud (demo)
                        </button>
                    </div>

                    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <button
                            onClick={() => onNavigate('signup')}
                            style={{
                                color: '#0052cc',
                                textDecoration: 'none',
                                fontWeight: '600',
                                fontSize: '0.9em',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer'
                            }}
                        >
                            Create account
                        </button>
                    </div>
                </div>

                {/* Footer */}
                <div style={{
                    borderTop: `1px solid ${theme.border}`,
                    padding: '16px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    background: globalTheme.bg === '#000000' ? '#000' : '#f8fafc',
                    color: globalTheme.bg === '#000000' ? '#fff' : '#000',
                    fontSize: '0.75em'
                }}>
                    {[
                        { name: 'Home', view: 'dashboard' },
                        { name: 'Accounts', view: 'accounts' },
                        { name: 'History', view: 'history' },
                        { name: 'Settings', view: 'settings' }
                    ].map((item, i) => (
                        <div key={i} style={{
                            flex: 1,
                            textAlign: 'center',
                            fontWeight: '500',
                            padding: '8px',
                            background: 'transparent',
                            color: globalTheme.bg === '#000000' ? '#fff' : theme.muted,
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                            onClick={() => onNavigate(item.view as 'dashboard' | 'accounts' | 'history' | 'settings')}
                        >
                            {item.name}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
export default Login;
