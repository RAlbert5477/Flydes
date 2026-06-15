import React, { useState, useEffect } from 'react';
import './login.css'; 

function UserPanel({ token, onLogout }) {
  const [user, setUser] = useState(null);
  const [vehicle, setVehicle] = useState({ vin: '', make: '', model: '' });
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/me', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
          setVehicle(data.vehicle);
        } else {
          onLogout(); 
        }
      } catch (err) {
        console.error("Błąd połączenia: ", err);
      }
    };

    fetchUserData();
  }, [token, onLogout]);

  const handleVehicleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:3000/api/vehicle', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(vehicle)
      });
      const data = await res.json();
      if (res.ok) {
        setMessage({ type: 'success', text: 'Dane pojazdu zapisane poprawnie!' });
        setUser({ ...user, vehicle: data.vehicle });
      } else {
        setMessage({ type: 'error', text: 'Wystąpił błąd podczas zapisu.' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Błąd połączenia z serwerem.' });
    }
  };

  // NOWA FUNKCJA WYLOGOWANIA Z POWIADOMIENIEM BACKENDU
  const handleLogout = async () => {
    try {
      await fetch('http://localhost:3000/api/logout', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });
    } catch (err) {
      console.error("Błąd podczas wylogowywania na backendzie:", err);
    }
    // Wywołanie oryginalnej funkcji czyszczącej stan w App.jsx
    onLogout();
  };

  return (
    <div className="login-wrapper">
      <div className="glass-panel" style={{ color: '#fff' }}>
        <h2>Twój Profil</h2>
        {user && <p style={{ marginBottom: '20px', color: '#aaa' }}>Konto: {user.email}</p>}
        
        {message.text && <div className={`message ${message.type}`}>{message.text}</div>}

        <form onSubmit={handleVehicleUpdate}>
          <div className="input-group">
            <label>Numer VIN</label>
            <input 
              type="text" 
              value={vehicle.vin} 
              onChange={e => setVehicle({...vehicle, vin: e.target.value})} 
              placeholder="17-znakowy nr VIN"
            />
          </div>
          <div className="input-group">
            <label>Marka (np. BMW)</label>
            <input 
              type="text" 
              value={vehicle.make} 
              onChange={e => setVehicle({...vehicle, make: e.target.value})} 
            />
          </div>
          <div className="input-group">
            <label>Model (np. E46)</label>
            <input 
              type="text" 
              value={vehicle.model} 
              onChange={e => setVehicle({...vehicle, model: e.target.value})} 
            />
          </div>
          <button type="submit" className="btn-primary" style={{ marginBottom: '15px' }}>
            Zapisz Pojazd
          </button>
        </form>

        {/* ZMIENIONO: onClick odpala teraz handleLogout */}
        <button onClick={handleLogout} className="btn-primary" style={{ borderColor: '#e50914', color: '#e50914' }}>
          Wyloguj się
        </button>
      </div>
    </div>
  );
}

export default UserPanel;