import { useState } from "react";
import "../components/admin/WycenaDruku.css"; 

// Stała cena bazowa za 1 cm³ dla najprostszego wydruku (do skalowania kosztu materiału/czasu)
const VOLUME_BASE_COST = 0.15; // 0.15 zł za 1 cm³ dla wydruku PLA o niskim wypełnieniu

// Ceny bazowe dla części (arbitralna wartość początkowa za typ części)
const BASE_PRICES = {
  lotka: 250,
  dyfuzor: 400,
  splitter: 300,
  kanard: 150, 
  progi: 550, 
  wlot_powietrza: 180, 
  maska_wlot: 700, 
  obudowa_lusterek: 120, 
  fender_flares: 600, 
};

// Struktura marek i modeli
const CAR_MODELS = {
  Honda: ["Civic Type R (FK8)", "CRX", "NSX (NA1)", "S2000", "Integra Type R"],
  Toyota: ["Supra MK5", "GT86", "Celica (T23)", "MR2", "Yaris GR"],
  BMW: ["E46 (Sedan)", "F30", "E36 (Coupe)", "Z4 (E85)", "M2 (F87)"],
  Audi: ["A3 S-Line", "RS6 (C7)", "TT (8J)", "R8", "S4 B8"],
  Mercedes: ["C63 AMG (W204)", "A45 AMG", "SLS AMG", "GT S"],
  Mazda: ["MX-5 (NA)", "RX-7 (FD3S)", "RX-8", "Mazda 3 MPS"],
  Nissan: ["GT-R (R35)", "350Z", "Silvia (S15)", "200SX (S14)"],
  Subaru: ["Impreza WRX STI", "BRZ", "Legacy GT"],
  Volkswagen: ["Golf GTI MK7", "Passat B6"],
  Porsche: ["911 GT3", "Cayman GT4"]
};

function WycenaDruku() {
  const [brand, setBrand] = useState("");
  const [part, setPart] = useState("");
  const [quality, setQuality] = useState("");
  const [car, setCar] = useState("");
  const [finish, setFinish] = useState("");
  
  // NOWE/ZAKTUALIZOWANE STANY
  const [complexity, setComplexity] = useState(""); // Skomplikowanie
  const [material, setMaterial] = useState(""); // Rodzaj materiału
  const [volumeCm3, setVolumeCm3] = useState(""); // Rozmiar w cm3 (Input)
  const [infill, setInfill] = useState(""); // Gęstość wypełnienia
  
  const [price, setPrice] = useState(null);

  const calculatePrice = () => {
    // 1. Walidacja wszystkich wymaganych pól
    if (!part || !quality || !car || !finish || !brand || !complexity || !material || !volumeCm3 || !infill) {
      alert("Uzupełnij wszystkie pola: Marka, Model, Część, Skomplikowanie, Materiał, Objętość, Jakość i Wykonanie!");
      return;
    }

    const volume = parseFloat(volumeCm3);
    if (isNaN(volume) || volume <= 0) {
        alert("Wprowadź poprawną objętość w cm³!");
        return;
    }

    // 2. WSPÓŁCZYNNIKI
    const qualityMultiplier = {
      standard: 1.0,
      premium: 1.3,
      show: 1.6,
    };
    
    const finishCosts = {
      printOnly: 1.0,
      processed: 1.4,
    };
    
    // Nowe/Zaktualizowane współczynniki
    const materialMultiplier = {
        PLA: 1.0,
        PETG: 1.2,
        ABS: 1.4,
        'PETG-HF': 1.6, // Higher Factor for High-Flow PETG
    };

    const complexityMultiplier = {
        male: 1.0,      // Druk prostej geometrii, krótki czas
        srednie: 1.3,   // Średnio skomplikowana geometria, wymaga podpór
        duze: 1.7,      // Bardzo skomplikowana geometria, długi czas i ryzyko błędu
    };
    
    const infillMultiplier = {
        niska: 1.0, 
        srednia: 1.15,
        wysoka: 1.4, 
    };
    
    // 3. OBLICZENIE KOSZTU BAZOWEGO
    const partBasePrice = BASE_PRICES[part] || 0;
    
    // Koszt bazowy = Cena za typ części + (Objętość * Cena za 1 cm³)
    const baseTotal = partBasePrice + (volume * VOLUME_BASE_COST); 

    // 4. MNOŻNIKI
    const q = qualityMultiplier[quality] || 1;
    const f = finishCosts[finish] || 1;
    const c = complexityMultiplier[complexity] || 1;
    const m = materialMultiplier[material] || 1;
    const i = infillMultiplier[infill] || 1;

    // 5. CAŁKOWITY KOSZT
    const total = Math.round(baseTotal * q * f * c * m * i); 

    setPrice(total);
  };

  const selectedModels = CAR_MODELS[brand] || [];

  return (
    <div className="wycena-container">
      <h1>Kalkulator Wyceny Druku 3D</h1>

      {/* WYBÓR MARKI I MODELU (Bez zmian) */}
      <div className="form-group">
        <label>Marka auta:</label>
        <select value={brand} onChange={(e) => {
            setBrand(e.target.value);
            setCar(""); 
        }}>
          <option value="">-- wybierz markę --</option>
          {Object.keys(CAR_MODELS).map(b => (
              <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Model auta:</label>
        <select value={car} onChange={(e) => setCar(e.target.value)} disabled={!brand}>
          <option value="">-- wybierz model --</option>
          {selectedModels.map(c => (
              <option key={c} value={c.toLowerCase().replace(/[^a-z0-9]/g, '')}>{c}</option>
          ))}
        </select>
      </div>
      
      {/* WYBÓR CZĘŚCI (Bez zmian) */}
      <div className="form-group">
        <label>Część do druku:</label>
        <select value={part} onChange={(e) => setPart(e.target.value)}>
          <option value="">-- wybierz część --</option>
          <optgroup label="Standardowe Części Tuningowe">
            <option value="lotka">Lotka tylna</option>
            <option value="dyfuzor">Dyfuzor tylny</option>
            <option value="splitter">Splitter przedni</option>
          </optgroup>
          <optgroup label="Dodatkowe Sportowe Elementy">
            <option value="kanard">Kanardy przednie (Zestaw)</option>
            <option value="progi">Sportowe Progi Boczne (Zestaw)</option>
            <option value="wlot_powietrza">Wlot Powietrza / Scoop (Mały)</option>
            <option value="maska_wlot">Maska z wlotem (Duża, zintegrowana)</option>
            <option value="obudowa_lusterek">Obudowy lusterek (Zestaw)</option>
            <option value="fender_flares">Poszerzenia Nadkoli (Fender Flares)</option>
          </optgroup>
        </select>
      </div>
      
      {/* NOWE POLE WYBORU: SKOMPLIKOWANIE WYDRUKU */}
      <div className="form-group">
        <label>Skomplikowanie wydruku:</label>
        <select value={complexity} onChange={(e) => setComplexity(e.target.value)}>
          <option value="">-- wybierz skomplikowanie --</option>
          <option value="male">Małe (Prosta geometria, niewiele podpór)</option>
          <option value="srednie">Średnie (Umiarkowana geometria, standardowe podpory)</option>
          <option value="duze">Duże (Złożona geometria, dużo podpór, ryzyko)</option>
        </select>
      </div>
      
      {/* NOWE POLE WYBORU: MATERIAŁ */}
      <div className="form-group">
        <label>Materiał Druku:</label>
        <select value={material} onChange={(e) => setMaterial(e.target.value)}>
          <option value="">-- wybierz materiał --</option>
          <option value="PLA">PLA (Standard, łatwy w obróbce)</option>
          <option value="PETG">PETG (Wytrzymałość/Temp. - Dobry kompromis)</option>
          <option value="ABS">ABS (Wysoka odporność mechaniczna i termiczna)</option>
          <option value="PETG-HF">PETG-HF (High Flow - Wyższa jakość druku/szybszy czas)</option>
        </select>
      </div>
      
      {/* NOWE POLE WPROWADZANIA: OBJĘTOŚĆ W CM³ */}
      <div className="form-group">
        <label>Objętość do wydruku (cm³):</label>
        <input 
          type="number" 
          placeholder="Wprowadź objętość w cm³ (np. 500)"
          value={volumeCm3} 
          onChange={(e) => setVolumeCm3(e.target.value)}
          min="1"
        />
      </div>
      
      {/* NOWE POLE WYBORU: GĘSTOŚĆ WYPEŁNIENIA */}
      <div className="form-group">
        <label>Gęstość Wypełnienia (Infill):</label>
        <select value={infill} onChange={(e) => setInfill(e.target.value)}>
          <option value="">-- wybierz gęstość --</option>
          <option value="niska">Niska (15-25%): Lekka konstrukcja, mała wytrzymałość</option>
          <option value="srednia">Średnia (30-40%): Standard, dobry stosunek wytrzymałości do kosztu</option>
          <option value="wysoka">Wysoka (50-70%): Duża wytrzymałość, wyższa cena</option>
        </select>
      </div>
      
      {/* Wybór Jakości Druku */}
      <div className="form-group">
        <label>Jakość druku 3D:</label>
        <select value={quality} onChange={(e) => setQuality(e.target.value)}>
          <option value="">-- wybierz jakość --</option>
          <option value="standard">Standard (Wydruk surowy)</option>
          <option value="premium">Premium (Podstawowa obróbka + Podkład)</option>
          <option value="show">Show (Pełne szlifowanie + Lakier)</option>
        </select>
      </div>

      {/* Wybór Postprocessingu (Rodzaj wykonania) */}
      <div className="form-group">
        <label>Rodzaj wykonania:</label>
        <select value={finish} onChange={(e) => setFinish(e.target.value)}>
          <option value="">-- wybierz --</option>
          <option value="printOnly">Tylko wydruk 3D (bez wykończenia)</option>
          <option value="processed">Gotowy produkt (Pełen postprocessing)</option>
        </select>
      </div>

      {finish === "printOnly" && (
        <p className="warning">
          ⚠️ Wybrałeś opcję **SAMEGO** wydruku.  
          Postprocessing (szlifowanie, obróbka, lakierowanie) należy wykonać
          samodzielnie, aby uzyskać docelowy wygląd części.
        </p>
      )}

      <button onClick={calculatePrice}>Oblicz wycenę</button>

      {price !== null && (
        <div className="result-box">
          <h2>Szacowana cena: {price} zł</h2>
          <p>
            Część: <b>{part.toUpperCase()}</b>
            <br />
            Wybrany model: **{brand} {car}**
          </p>
        </div>
      )}
    </div>
  );
}

export default WycenaDruku;