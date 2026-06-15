import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

function Cart() {
  const { cartItems, removeFromCart, clearCart, getTotalPrice } = useCart();
  const navigate = useNavigate();

  return (
    // ⬇️ ZMIENIONE STYLE KONTEJNERA: Ciemne tło, karmazynowe cienie
    <div className="cart-container" style={{ maxWidth: '900px', margin: '50px auto', padding: '20px', backgroundColor: '#1f1f1f', borderRadius: '12px', boxShadow: 'rgba(213, 188, 193, 0.4)' }}>
      <h1 style={{ textAlign: 'center', color: 'white', marginBottom: '30px', borderBottom: '2px solid crimson', paddingBottom: '10px' }}>Twój Koszyk</h1>
      
      {cartItems.length === 0 ? (
        // ⬇️ STYL DLA PUSTEGO KOSZYKA
        <div style={{ textAlign: 'center', padding: '40px', border: '1px dashed #555', borderRadius: '8px', backgroundColor: '#2a2a2a' }}>
            <p style={{ marginBottom: '20px', fontSize: '18px', color: '#ccc' }}>Koszyk jest pusty. Wybierz części w konfiguratorze!</p>
            <button 
                onClick={() => navigate('/')}
                // ⬇️ STYL PRZYCISKU: Użycie czerwonego/karmazynowego akcentu
                style={{ padding: '10px 20px', backgroundColor: 'crimson', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
            >
                Przejdź do Strony Głównej
            </button>
        </div>
      ) : (
        <>
          {/* ⬇️ STYL TABELI: Ciemne tło, jasne linie */}
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px', background: '#2a2a2a', borderRadius: '8px', overflow: 'hidden' }}>
            <thead>
              <tr style={{ backgroundColor: 'crimson', color: 'white' }}>
                <th style={tableHeaderStyle}>Część</th>
                <th style={tableHeaderStyle}>Auto</th>
                <th style={tableHeaderStyle}>Cena jednostkowa</th>
                <th style={tableHeaderStyle}>Suma</th>
                <th style={tableHeaderStyle}>Akcje</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #444', color: 'white' }}>
                  <td style={tableCellStyle}>{item.name}</td>
                  <td style={tableCellStyle}>{item.brand} {item.car}</td>
                  <td style={tableCellStyle}>{parseFloat(item.price).toFixed(2)} zł</td>
                  <td style={tableCellStyle}>{(parseFloat(item.price) * item.quantity).toFixed(2)} zł</td>
                  <td style={tableCellStyle}>
                    {/* ⬇️ STYL PRZYCISKU USUŃ: Ciemny kolor, ale czytelny */}
                    <button 
                      onClick={() => removeFromCart(item.id)} 
                      style={removeButtonStyle}
                    >
                      Usuń
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2 style={{ textAlign: 'right', marginTop: '20px', color: 'white' }}>
            Łączna cena: <span style={{ color: 'crimson', fontWeight: 'bold', fontSize: '1.2em' }}>{getTotalPrice().toFixed(2)} zł</span>
          </h2>

          <div style={{ textAlign: 'right', marginTop: '30px' }}>
            <button 
              onClick={clearCart} 
              style={{ ...clearButtonStyle, marginRight: '15px' }}
            >
              Wyczyść Koszyk
            </button>
            <button style={checkoutButtonStyle}>
              Zamawiam i Płacę
            </button>
          </div>
        </>
      )}
    </div>
  );
}

// ⬇️ Zaktualizowane Wewnętrzne Style, aby pasowały do ciemnego motywu
const tableHeaderStyle = { padding: '15px', textAlign: 'left', fontWeight: 'bold', border: 'none', color: 'white' };
const tableCellStyle = { padding: '15px', borderBottom: '1px solid #444', textAlign: 'left' };
const removeButtonStyle = { padding: '8px 12px', backgroundColor: '#444', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '14px' };
const clearButtonStyle = { padding: '12px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px' };
const checkoutButtonStyle = { padding: '12px 20px', backgroundColor: 'crimson', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' };


export default Cart;