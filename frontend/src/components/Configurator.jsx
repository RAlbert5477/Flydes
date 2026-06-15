import { useLocation } from "react-router-dom";
import "./Configurator.css"
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext"; 
// ⚠️ Uwaga: usunięto stary nagłówek, który był w pierwotnym pliku!

export default function Configurator() {
    
  const [spoilerIndex, setSpoilerIndex] = useState(0); 
  const [frontIndex, setFrontIndex] = useState(0);

  const location = useLocation();
  // Używamy destrukturyzacji z domyślnymi pustymi wartościami, aby uniknąć błędów
  const { brand = '', car = '' } = location.state || {}; 
  
  const { addToCart } = useCart();
  const { addToast } = useToast();
  
  // Definicja wariantów i ich cen (Symulacja, Zgodna z poprzednimi krokami)
  const frontVariants = [
      { name: "Standardowy Dyfuzor (Basic)", basePrice: 400 },
      { name: "Dyfuzor Sportowy (Premium)", basePrice: 650 },
      { name: "Dyfuzor GT (Ultimate Race)", basePrice: 900 },
  ];
  
  const spoilerVariants = [
      { name: "Fabryczna Lotka (OEM Look)", basePrice: 200 },
      { name: "Sportowa Lotka (Street Style)", basePrice: 350 },
      { name: "Spoiler Typu Wing (Race Spec)", basePrice: 600 },
  ];
  
  const handleAddToCart = (partType, index) => {
      let variant;
      if (partType === 'front') {
          variant = frontVariants[index];
      } else {
          variant = spoilerVariants[index];
      }

      const item = {
          name: variant.name,
          brand: brand,
          car: car,
          price: variant.basePrice.toFixed(2), 
      };

      addToCart(item);
      addToast(`Dodano do koszyka: ${item.name} (${brand} ${car}) za ${item.price} zł!`, 'success');
  }
  
  const currentFrontVariant = frontVariants[frontIndex];
  const currentSpoilerVariant = spoilerVariants[spoilerIndex];


  if (!car || !brand) {
      return (
      <div className="configurator-box error-message" style={{textAlign: 'center', margin: '100px auto'}}>
          <h1>Błąd Wczytywania Konfiguracji</h1>
          <p>Proszę wrócić na stronę główną i wybrać pojazd z listy.</p>
      </div>
      );
  }
    
  return (
    // ⬇️ Usuwamy stary, zdublowany nagłówek
    <div className="configurator-box">
        <div>
            <h1>Precyzyjny Konfigurator Części</h1>
            <p>Aktualnie konfigurujesz: **{brand.toUpperCase()} {car.toUpperCase()}**</p>
        </div>
        
        {/* SEKCJA FRONT / DYFUZOR */}
        <div className="configurator-section">
            <img 
                // ZDJĘCIA ZMIENIAJĄ SIĘ PRAWIDŁOWO (np. /imgCars/Honda/civic/front/front-0.png)
                src={`/imgCars/${brand}/${car}/front/front-${frontIndex}.png`}
                alt={`${brand} ${car} front wariant ${frontIndex}`}
                className="configurator-image" // Dodajemy klasę dla styli
            />

            <div className="configurator-buttons">
                <h3>Wybierz Dyfuzor / Zderzak Frontowy</h3>
                <div className="options-grid">
                  {frontVariants.map((variant, index) => (
                      <button 
                          key={index}
                          onClick={() => setFrontIndex(index)}
                          className={frontIndex === index ? "active" : ""} 
                      >
                          {variant.name} ({variant.basePrice} zł)
                      </button>
                  ))}
                </div>
                <button 
                    className="add-to-cart-btn"
                    onClick={() => handleAddToCart('front', frontIndex)}
                    style={{ marginTop: '20px', backgroundColor: 'crimson', color: 'white', padding: '15px 10px', width: '90%', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                    Dodaj {currentFrontVariant.name} do Koszyka ({currentFrontVariant.basePrice} zł)
                </button>
            </div>
        </div>
        
        {/* SEKCJA SPOILER / LOTKA */}
        <hr style={{width: '90%', margin: '40px auto'}}/>
        <div className="configurator-section">
            <img 
                // ZDJĘCIA ZMIENIAJĄ SIĘ PRAWIDŁOWO (np. /imgCars/Honda/civic/spoiler/spoiler-0.png)
                src={`/imgCars/${brand}/${car}/spoiler/spoiler-${spoilerIndex}.png`}
                alt={`${brand} ${car} spoiler wariant ${spoilerIndex}`}
                className="configurator-image" // Dodajemy klasę dla styli
            />
         <div className="configurator-buttons">
            <h3>Wybierz Spoiler / Lotkę Tylną</h3>
            <div className="options-grid">
                {spoilerVariants.map((variant, index) => (
                    <button 
                        key={index}
                        onClick={() => setSpoilerIndex(index)}
                        className={spoilerIndex === index ? "active" : ""} 
                    >
                        {variant.name} ({variant.basePrice} zł)
                    </button>
                ))}
            </div>
            <button 
                className="add-to-cart-btn"
                onClick={() => handleAddToCart('spoiler', spoilerIndex)}
                style={{ marginTop: '20px', backgroundColor: 'crimson', color: 'white', padding: '15px 10px', width: '90%', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
            >
                Dodaj {currentSpoilerVariant.name} do Koszyka ({currentSpoilerVariant.basePrice} zł)
            </button>
         </div>
        </div>
    </div>
    );
}