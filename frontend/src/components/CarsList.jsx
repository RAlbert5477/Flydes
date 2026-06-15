import "./CarsList.css"
import { useNavigate } from "react-router-dom";

// Zostawiamy klucze w CarsList.jsx tak jak są, aby pasowały do Page.jsx 
// (zakładam, że Page.jsx przekazuje TOYOTA w duzych literach)
const carsByBrand = {
  HONDA: ["civic", "accord", "crx", "s2000"], 
  TOYOTA: ["supra mk5","celica","gt86","camry"], // ⬅️ Upewnij się, że klucze są DUŻYMI LITERAMI
  BMW: ["1 series","m4","3 series","z4"],
  AUDI: ["a3","a4","a1","tt"],
  MERCEDES: ["s class","c class","cla","cls"],
  VOLKSWAGEN: ["golf 5 gti","golf 6","golf 4","scirocco"],
};

// Funkcja do konwersji 'TOYOTA' na 'Toyota'
const formatBrandFolderName = (brandName) => {
    if (!brandName) return '';
    // Bierzemy pierwszą literę i zamieniamy na dużą, resztę na małe.
    return brandName.charAt(0).toUpperCase() + brandName.slice(1).toLowerCase();
}

export default function CarsList({ brand }) {
  
    // ⬇️ WAŻNE: Użyjemy brand.toUpperCase() do szukania w carsByBrand, aby mieć pewność, że znajdzie model
    const cars = carsByBrand[brand.toUpperCase()] || []; 
    const navigate = useNavigate();

    // ⬇️ FORMATOWANIE MARKI DLA ŚCIEŻKI ZDJĘCIA
    const brandFolderName = formatBrandFolderName(brand);


  return (
    <div className="carsList">
      <h2>{brand}</h2>

      {cars.length === 0 ? (
        <p>Brak danych o modelach dla wybranej marki.</p>
      ) : (
        <ul>
          {cars.map((car) => (
            <li  key={car}>
            
              <div className="carButton"
                onClick={() => navigate("/konfigurator", {
                  state: {brand, car}
                })}
              >
                  {/* ⬇️ ZMIANA: Użycie brandFolderName, które daje "Toyota" zamiast "TOYOTA" */}
                  {/* Oczekiwana ścieżka: /imgCars/Toyota/celica/1.png */}
                  <img src={`/imgCars/${brandFolderName}/${car}/1.png`} alt={`${brand} ${car}`} />
                  
                  <p className="carName"> <span>{brand} </span> {car.toUpperCase()}</p>
              </div>

            </li>
          ))}
        </ul>
      )}
    </div>
  );
}