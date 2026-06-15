import React, { useState } from 'react';
import './login.css';

function Login({ onLoginSuccess }) {
  const [isLoginView, setIsLoginView] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleAuth = async (e) => {
    e.preventDefault();
    const endpoint = isLoginView ? '/api/login' : '/api/register';
    
    try {
      const res = await fetch(`http://localhost:3000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await res.json();

      if (res.ok) {
        if (isLoginView) {
          // Logowanie udane - przekazujemy token wyżej
          onLoginSuccess(data.token);
        } else {
          setMessage({ type: 'success', text: 'Zarejestrowano! Możesz się teraz zalogować.' });
          setIsLoginView(true);
          setPassword('');
        }
      } else {
        setMessage({ type: 'error', text: data.message });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Błąd połączenia z serwerem.' });
    }
  };

  return (
    <div className="login-wrapper">
      <div className="glass-panel">
        <h2>{isLoginView ? 'Logowanie' : 'Rejestracja'}</h2>
        
        {message.text && <div className={`message ${message.type}`}>{message.text}</div>}

        <form onSubmit={handleAuth}>
          <div className="input-group">
            <label>Adres E-mail</label>
            <input 
              type="email" 
              required 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
            />
          </div>
          <div className="input-group">
            <label>Hasło</label>
            <input 
              type="password" 
              required 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>
          <button type="submit" className="btn-primary">
            {isLoginView ? 'Zaloguj' : 'Zarejestruj się'}
          </button>
        </form>

        <div className="toggle-link" onClick={() => {
          setIsLoginView(!isLoginView);
          setMessage({ type: '', text: '' });
        }}>
          {isLoginView ? 'Nie masz konta? Zarejestruj się.' : 'Masz już konto? Zaloguj się.'}
        </div>
      </div>
    </div>
  );
}

export default Login;