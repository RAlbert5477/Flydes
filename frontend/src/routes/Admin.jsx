import { Routes, Route } from "react-router-dom";
import AdminPanel from "../components/admin/AdminPanel";
import ListaZamowien from "../components/admin/ListaZamowien";
import Gallery from "../components/admin/BeforeAfterGallery";
import AdminLayout from "../components/admin/AdminLayout"; // Importujemy layout z nawigacją

function Admin() {
  return (
    <Routes>
      {/* Bazowy element Admina z nawigacją (AdminLayout) */}
      <Route path="/" element={<AdminLayout />}> 
        
        {/* Sub-trasy, które będą ładowane w środku <AdminLayout> */}
        <Route path="dodaj-czesc" element={<AdminPanel />} />
        <Route path="zamowienia" element={<ListaZamowien />} />
        <Route path="galeria" element={<Gallery />} />
        
        {/* Domyślny widok po wejściu na /admin */}
        <Route index element={<AdminPanel />} /> 

      </Route>
    </Routes>
  );
}

export default Admin;