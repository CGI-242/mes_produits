import React, { useState, useCallback } from 'react';
import LoginEmail from './auth/LoginEmail';
import LoginPassword from './auth/LoginPassword';
import Register from './auth/Register';
import VerifyOtp from './auth/VerifyOtp';
import Dashboard from './dashboard/Dashboard';
import Toast from './components/Toast';
import './App.css';

function App() {
  const [step, setStep] = useState('email');
  const [email, setEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [user, setUser] = useState(null);
  const [otpSource, setOtpSource] = useState('');
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  const closeToast = useCallback(() => {
    setToast(null);
  }, []);

  const handleEmailNext = (emailValue) => {
    setEmail(emailValue);
    setStep('password');
  };

  const handleLoginOtp = (userData, otp) => {
    setUser(userData);
    setOtpCode(otp);
    setOtpSource('login');
    setStep('verify-otp');
  };

  const handleRegistered = (registeredEmail, otp) => {
    setEmail(registeredEmail);
    setOtpCode(otp);
    setOtpSource('register');
    setStep('verify-otp');
    showToast('Cabinet et compte administrateur créés avec succès.');
  };

  const handleOtpVerified = () => {
    if (otpSource === 'login') {
      showToast('Connexion réussie.');
      setStep('dashboard');
    } else {
      showToast('Identité vérifiée avec succès.');
      setStep('password');
    }
  };

  const handleLogout = () => {
    setStep('email');
    setEmail('');
    setUser(null);
    setOtpCode('');
    setOtpSource('');
    showToast('Déconnexion réussie.', 'info');
  };

  return (
    <>
      {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
      {(() => {
        switch (step) {
          case 'email':
            return <LoginEmail onNext={handleEmailNext} onRegister={() => setStep('register')} />;
          case 'password':
            return <LoginPassword email={email} onNext={handleLoginOtp} onBack={() => setStep('email')} />;
          case 'register':
            return <Register onBack={() => setStep('email')} onRegistered={handleRegistered} />;
          case 'verify-otp':
            return <VerifyOtp email={email} otpCode={otpCode} onVerified={handleOtpVerified} />;
          case 'dashboard':
            return (
              <Dashboard
                userName={user ? `${user.prenom} ${user.nom}` : 'Utilisateur'}
                companyName={user ? user.cabinet : 'Mon Cabinet'}
                onLogout={handleLogout}
              />
            );
          default:
            return <LoginEmail onNext={handleEmailNext} onRegister={() => setStep('register')} />;
        }
      })()}
    </>
  );
}

export default App;
