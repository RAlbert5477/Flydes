import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext();

export const useToast = () => {
  return useContext(ToastContext);
};

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState(null); // { message: string, type: 'success' | 'error' }

  const addToast = useCallback((message, type = 'success') => {
    setToast({ message, type });

    // Automatyczne ukrywanie po 3 sekundach
    setTimeout(() => {
      setToast(null);
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      {/* ⬇️ Renderowanie Komponentu Powiadomienia */}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </ToastContext.Provider>
  );
};


// --- Komponent Toast.jsx (Wewnętrzny, z ZMIENIONYMI STYLAMI) ---

// ⬇️ ZMIANA STYLI: Użycie 'left: 50%' i transform: 'translateX(-50%)' do centrowania.
const toastStyles = {
  position: 'fixed',
  top: '30px', 
  left: '50%', // Centrowanie poziome
  transform: 'translateX(-50%)', // Korekta centrowania na podstawie własnej szerokości
  padding: '15px 25px',
  borderRadius: '8px',
  color: 'white',
  fontWeight: 'bold',
  zIndex: 2000,
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
  display: 'flex',
  alignItems: 'center',
  transition: 'opacity 0.3s ease-out, transform 0.3s ease-out',
};

const getBackgroundColor = (type) => {
  switch (type) {
    case 'success':
      return '#28a745'; 
    case 'error':
      return '#dc3545'; 
    default:
      return 'crimson'; 
  }
};

const getEmoji = (type) => {
  switch (type) {
    case 'success':
      return '✅';
    case 'error':
      return '❌';
    default:
      return 'ℹ️';
  }
};

const Toast = ({ message, type }) => (
  <div style={{ ...toastStyles, backgroundColor: getBackgroundColor(type) }}>
    <span style={{ marginRight: '10px', fontSize: '18px' }}>{getEmoji(type)}</span>
    {message}
  </div>
);