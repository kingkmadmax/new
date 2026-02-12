import { useState } from 'react';
import { speakText } from '../utils/textToSpeech';
import { type AppTheme } from './HighContrastSettings';

interface SignupProps {
    onNavigate: (view: 'landing' | 'login' | 'signup' | 'dashboard' | 'settings' | 'accounts' | 'history' | 'transfer' | 'payments' | 'topup' | 'request') => void;
    theme: AppTheme;
    textSize: number;
    onCycleTextSize: () => void;
}

const Signup = ({ onNavigate, theme: globalTheme, textSize, onCycleTextSize }: SignupProps) => {
    // Local state
    const [showPassword, setShowPassword] = useState(false);

    // Derived state for high contrast mode (dark mode)
    const highContrast = globalTheme.bg === '#000000';

    // Read page aloud function
    const readPageAloud = () => {
        const pageText = `Create Account. Register as a new user. Enter your details to open an account. Then choose if you want to use Face ID or fingerprint for quick login. 
        Full name field. Use your legal name to match your bank records. 
        Phone or email field. This will be used for login and security alerts. 
        Password field with show password button. At least 8 characters. Use numbers and letters. 
        Confirm password field. Make sure it matches the password above. 
        Register button. 
        Set up biometrics section. If your device supports it, you can enable quick login using Face ID or fingerprint. You can change this anytime in Settings. 
        Enable Face ID login button. Enable fingerprint login button. 
        Back to login link.`;
        speakText(pageText);
    };

    // const toggleHighContrast = () => setHighContrast(!highContrast);
    // The cycleTextSize function and textSize state are removed as per instruction.
    // If text size adjustment is still desired, the state and function would need to be re-added.

    const theme = {
        bg: globalTheme.bg,
        text: globalTheme.text,
        primary: '#0052cc',
        primaryText: '#ffffff',
        border: '#e2e8f0',
        inputBg: globalTheme.bg === '#000000' ? '#333' : '#f8fafc',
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
                            Account creation with clear labels, biometrics, and screen reader support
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
                            Text size
                        </button>
                        <button
                            onClick={readPageAloud}
                            style={{
                                padding: '8px 16px',
                                background: '#10b981',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                fontWeight: '600',
                                cursor: 'pointer'
                            }}
                        >
                            🔊 Read Page Aloud
                        </button>
                        <button onClick={() => onNavigate('settings')} style={{ padding: '8px 16px', background: '#e0f2fe', color: '#0284c7', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: 'pointer' }}>
                            High contrast
                        </button>
                    </div>
                </div>
                <p style={{ marginTop: '20px', fontSize: '12px', color: '#94a3b8' }}>
                    All fields have labels outside inputs. Touch targets are at least 56px high for low vision accessibility.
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
                        <h2 style={{ fontSize: '1.25em', fontWeight: 'bold', marginBottom: '8px' }}>Create Account</h2>
                        <p style={{ fontSize: '0.875em', color: theme.muted }}>Register as a new user</p>
                        <p style={{ fontSize: '0.875em', color: theme.muted, marginTop: '10px', lineHeight: '1.5' }}>
                            Enter your details to open an account. Then choose if you want to use Face ID or fingerprint for quick login.
                        </p>
                    </div>

                    {/* Branding Card */}
                    <div style={{ background: highContrast ? '#333' : '#0052cc', padding: '12px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '30px' }}>
                        <div style={{ width: '32px', height: '32px', background: 'white', borderRadius: '6px', color: '#0052cc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>B</div>
                        <div style={{ color: 'white' }}>
                            <div style={{ fontWeight: 'bold', fontSize: '0.9em' }}>MyBank Ethiopia</div>
                            <div style={{ fontSize: '0.75em', opacity: 0.8 }}>Create account</div>
                        </div>
                    </div>

                    {/* Big Logo */}
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '30px' }}>
                        <div style={{ width: '80px', height: '80px', background: '#0052cc', borderRadius: '12px', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px', fontWeight: 'bold' }}>B</div>
                    </div>

                    <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                        <h3 style={{ fontSize: '1.25em', fontWeight: 'bold', marginBottom: '8px' }}>Create your account</h3>
                        <p style={{ fontSize: '0.875em', color: theme.muted }}>Use your full name and an Ethiopian phone or email you can access.</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9em' }}>Full name</label>
                            <input
                                type="text"
                                placeholder="As shown on your ID"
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
                                Use your legal name to match your bank records.
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9em' }}>Phone or email</label>
                            <input
                                type="text"
                                placeholder="+251 9 0000 0000 or example@bank.et"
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
                                This will be used for login and security alerts.
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9em' }}>Password</label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create a strong password"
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
                                At least 8 characters. Use numbers and letters.
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9em' }}>Confirm password</label>
                            <input
                                type="password"
                                placeholder="Type your password again"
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
                                Make sure it matches the password above.
                            </div>
                        </div>

                        <button style={{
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
                            Register
                        </button>
                    </form>

                    {/* Biometrics */}
                    <div style={{ marginTop: '30px' }}>
                        <h4 style={{ fontSize: '0.9em', fontWeight: 'bold', marginBottom: '8px' }}>Set up biometrics (optional)</h4>
                        <p style={{ fontSize: '0.8em', color: theme.muted, marginBottom: '16px' }}>
                            If your device supports it, you can enable quick login using Face ID or fingerprint. You can change this anytime in Settings {'>'} Profile.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <button style={{ width: '100%', padding: '16px', background: '#ecf4ff', color: '#0052cc', border: 'none', borderRadius: '8px', fontWeight: '600' }}>
                                Enable Face ID login
                            </button>
                            <button style={{ width: '100%', padding: '16px', background: '#ecf4ff', color: '#0052cc', border: 'none', borderRadius: '8px', fontWeight: '600' }}>
                                Enable fingerprint login
                            </button>
                        </div>
                    </div>

                    <div style={{ textAlign: 'center', margin: '24px 0' }}>
                        <button
                            onClick={() => onNavigate('login')}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: '#0052cc',
                                fontWeight: '600',
                                fontSize: '0.9em',
                                cursor: 'pointer'
                            }}
                        >
                            Back to login
                        </button>
                    </div>

                    {/* Info Box */}
                    <div style={{ background: '#ecf4ff', padding: '20px', borderRadius: '8px', marginBottom: '24px' }}>
                        <h4 style={{ fontSize: '0.9em', fontWeight: 'bold', marginBottom: '8px', color: '#0f172a' }}>Voice-over and screen reader</h4>
                        <p style={{ fontSize: '0.8em', color: '#475569', marginBottom: '20px', lineHeight: '1.5' }}>
                            Screen readers will read: "Create your account. Logo. Full name field. Phone or email field. Password field with show password button. Confirm password field. Register button. Set up biometrics section with Face ID and fingerprint buttons. Back to login link at bottom."
                        </p>
                        <button style={{ width: '100%', padding: '12px', background: 'transparent', border: '1px solid #0052cc', borderRadius: '6px', color: '#0052cc', fontWeight: '600' }}>
                            Read this screen aloud (demo)
                        </button>
                    </div>
                </div>

                {/* Footer */}
                <div style={{
                    borderTop: '1px solid #e2e8f0',
                    padding: '16px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    background: globalTheme.bg === '#000000' ? '#000' : '#f8fafc',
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
                            color: globalTheme.bg === '#000000' ? '#fff' : '#64748b',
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

export default Signup;
