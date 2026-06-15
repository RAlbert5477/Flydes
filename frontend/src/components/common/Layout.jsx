import React from 'react';
import { Link } from 'react-router-dom';
import "./Layout.css";
// ⬇️ IMPORTUJ HOOK KOSZYKA
import { useCart } from '../../context/CartContext'; 

function Layout({ children }) {
  // ⬇️ UŻYJ HOOK KOSZYKA
  const { getItemCount } = useCart();
  const itemCount = getItemCount();

  return (
    <>
      <header className="global-header">
        <div className="logo-container">
          <img className="logo" src={`/logo/logo-car.png`} alt="logo" />
          <h1>FLY<span>DES</span></h1>
        </div>
        
        <nav className="main-nav">
          <Link to="/">Główna</Link>
<Link to="/podglad-3d">Podgląd 3D</Link>          
<Link to="/wycena">Kalkulator Wyceny</Link>
          
          {/* ZMODYFIKOWANY LINK KOSZYKA */}
          <Link to="/koszyk" className="cart-link">
             Koszyk 
             {itemCount > 0 && <span className="cart-count">{itemCount}</span>} 
          </Link>
          
          <Link to="/admin">Panel Admina</Link>

        </nav>
      </header>
      
      <main className="main-content-wrapper">
        {children}
      </main>
      
      <footer className="global-footer">

        {/* ⬇️ GRUPA LEWA: Informacje kontaktowe */}
        <div className="footer-contact">
          <p>Email: flydes@gmail.com</p>
          <p>Telefon: +48 516 567 514</p>
        </div>

        {/* ⬇️ GRUPA PRAWA: Prawa autorskie */}
        <div className="footer-copyright">
          <p>© 2025 FLYDES - Wszystkie prawa zastrzeżone. Druk 3D i obróbka części samochodowych.</p>
        </div>
        
        <div className="social-links">
        </div>
      </footer>

        
    </>
  );
}

export default Layout;