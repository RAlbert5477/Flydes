import React, { useState } from "react"; // ⬅️ Dodane dla obsługi stanu zalogowania
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"; // ⬅️ Dodane Navigate
import Page from './components/Page'
import "./App.css"
import Admin from "./routes/Admin";
import Configurator from './components/Configurator'
import Layout from "./components/common/Layout";
import WycenaDruku from "./routes/WycenaDruku";
import Cart from './routes/Cart'; 
import { CartProvider } from "./context/CartContext";
import { ToastProvider } from "./context/ToastContext"; 
import Viewer3D from "./routes/Viewer3D";

// ⬇️ NOWE IMPORTY KOMPONENTÓW LOGOWANIA (Dostosuj ścieżki do swoich folderów)
import Login from "./components/Login"; 
import UserPanel from "./components/UserPanel"; 

function App() {
  // ⬇️ STAN LOGINU
  const [token, setToken] = useState(localStorage.getItem('token'));

  const handleLoginSuccess = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return (
    // ⬇️ OTOCZ CAŁĄ APLIKACJĘ TOAST PROVIDEREM JAKO NAJZEWNĘTRZNIEJSZYM
    <ToastProvider> 
      <CartProvider>
        <Router>
          <Layout> 
            <Routes>
              {/* TWOJE DOTYCHCHASZOWE ŚCIEŻKI - NIENARUSZONE */}
              <Route path="/" element={<Page />} />
              <Route path="/konfigurator" element={<Configurator />} />
              <Route path="/koszyk" element={<Cart />} /> 
              <Route path="/wycena" element={<WycenaDruku />} /> 
              <Route path="/podglad-3d" element={<Viewer3D />} />
              <Route path="/admin/*" element={<Admin />} />

              {/* ⬇️ NOWE ŚCIEŻKI SYSTEMU LOGOWANIA */}
              <Route 
                path="/login" 
                element={
                  !token ? 
                  <Login onLoginSuccess={handleLoginSuccess} /> : 
                  <Navigate to="/panel" replace />
                } 
              />
              
              <Route 
                path="/panel" 
                element={
                  token ? 
                  <UserPanel token={token} onLogout={handleLogout} /> : 
                  <Navigate to="/login" replace />
                } 
              />

            </Routes>
          </Layout>
        </Router>
      </CartProvider>
    </ToastProvider> 
    // ⬆️ KONIEC PROVIDERÓW
  );
}

export default App;