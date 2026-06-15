import { Link, Outlet } from "react-router-dom";
// Zmieniamy na nowy, dedykowany CSS
import "./AdminLayout.css"; 

// Komponent do obsługi nawigacji w Panelu Admina
export default function AdminLayout() {
  return (
    <div className="admin-page-container">
      <nav className="admin-nav">
        {/* Linki są względne do trasy /admin */}
        <Link to="dodaj-czesc">Dodaj Część</Link>
        <Link to="zamowienia">Lista Zamówień</Link>
        <Link to="galeria">Galeria Before/After</Link>
      </nav>
      
      {/* <Outlet /> renderuje komponent dopasowany do sub-trasy, np. AdminPanel, ListaZamowien */}
      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
}