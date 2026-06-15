import { useState } from "react";
import BrandsButtons from "./BrandsButtons";
import CarsList from "./CarsList";
import "./Page.css";
import { Link } from "react-router-dom";

export default function Page() {
  const [selectedBrand, setSelectedBrand] = useState(null);

  return (
    <div>
      {/* USUNIĘTO: Nagłówek został usunięty, ponieważ jest renderowany przez komponent globalny 
          lub inny layout, co powodowało duplikację. */}
    
      <div className="main-content">
        <h1>Stwórz Swój Projekt 3D</h1>
        <p>Wybierz markę swojego samochodu, aby rozpocząć profesjonalną konfigurację części tuningowych.</p>
        
        <BrandsButtons onSelectBrand={setSelectedBrand} />

        {selectedBrand && <CarsList brand={selectedBrand} />}
      </div>
   
    {/* Tło strony */}
    <div className="background">
      <img src={`/logo/background-1.jpg`} alt="" />
        <div className="tint"></div>
    </div>
    </div>
  );
}