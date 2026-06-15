import React, { useState } from 'react';
import ModelBrowser from '../components/ModelBrowser'; 

export default function Viewer3D() {
  // 1. Rozbudowana baza danych z kategoriami
  const showroomData = {
    spoiler: {
      title: 'Spoilery',
      models: [
        { id: 'spo1', name: 'Spoiler Audi A5', path: '/models/car_spoiler.glb' },
        { id: 'spo2', name: 'Spoiler Subary ZXC', path: '/models/drag_spoiler.glb' },
        { id: 'spo3', name: 'Spoiler Toyora Supra', path: '/models/universal_spoiler_1.glb' },
      ]
    },
    dyfuzor: {
      title: 'Dyfuzory',
      models: [
        { id: 'dyf1', name: 'Dyfuzor Sport (Basic)', path: '/models/dyfuzor1.glb' },
        { id: 'dyf2', name: 'Dyfuzor Race', path: '/models/dyfuzor2.glb' },
      ]
    },
    splitter: {
      title: 'Splittery',
      models: [
        { id: 'spl1', name: 'Splitter Aero Front', path: '/models/splitter.glb' },
        // Dodaj więcej w przyszłości...
      ]
    },
    lotka: {
      title: 'Lotki',
      models: [
        { id: 'lot1', name: 'Lotka Street Style', path: '/models/lotka.glb' },
      ]
    },
    
    progi: {
      title: 'Progi',
      models: [
        { id: 'pro1', name: 'Progi M-Pakiet', path: '/models/progi.glb' },
      ]
    }
  };

  // 2. Stany do zarządzania wybraną kategorią i modelem
  // Domyślnie ustawiamy pierwszą kategorię (dyfuzor) i jej pierwszy model
  const categoriesKeys = Object.keys(showroomData);
  const [activeCategory, setActiveCategory] = useState(categoriesKeys[0]);
  const [activeModel, setActiveModel] = useState(showroomData[categoriesKeys[0]].models[0]);

  // Funkcja zmiany kategorii - automatycznie ładuje pierwszy model z nowej zakładki
  const handleCategoryChange = (categoryKey) => {
    setActiveCategory(categoryKey);
    const firstModelInCategory = showroomData[categoryKey].models[0];
    setActiveModel(firstModelInCategory || null);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px', color: '#e0e0e0', textAlign: 'center' }}>
      <h1 style={{ color: 'crimson', borderBottom: '2px solid #333', paddingBottom: '10px', marginBottom: '20px' }}>
        Galeria 3D - Showroom
      </h1>
      
      {/* 3. GŁÓWNE ZAKŁADKI (KATEGORIE) */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '30px', flexWrap: 'wrap' }}>
        {categoriesKeys.map((key) => (
          <button
            key={key}
            onClick={() => handleCategoryChange(key)}
            style={{
              padding: '12px 25px',
              backgroundColor: activeCategory === key ? 'crimson' : '#1a1a1a',
              color: activeCategory === key ? 'white' : '#a0a0a0',
              border: activeCategory === key ? '1px solid crimson' : '1px solid #333',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '16px',
              transition: 'all 0.3s ease',
              boxShadow: activeCategory === key ? '0 4px 10px rgba(220, 20, 60, 0.4)' : 'none'
            }}
          >
            {showroomData[key].title}
          </button>
        ))}
      </div>

      <div style={{ background: '#111', padding: '30px', borderRadius: '15px', border: '1px solid #333', minHeight: '600px' }}>
        
        {/* 4. SUB-MENU (MODELE W DANEJ KATEGORII) */}
        {showroomData[activeCategory].models.length > 0 ? (
          <>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '20px', flexWrap: 'wrap' }}>
              {showroomData[activeCategory].models.map((model) => (
                <button
                  key={model.id}
                  onClick={() => setActiveModel(model)}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: activeModel?.id === model.id ? '#333' : 'transparent',
                    color: activeModel?.id === model.id ? 'white' : '#888',
                    border: activeModel?.id === model.id ? '1px solid #666' : '1px solid transparent',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {model.name}
                </button>
              ))}
            </div>

            {/* 5. PRZEGLĄDARKA 3D */}
            {activeModel && (
              <div style={{ animation: 'fadeIn 0.5s' }}>
                <h2 style={{ marginBottom: '15px', color: '#fff', fontSize: '22px' }}>{activeModel.name}</h2>
                <ModelBrowser 
                  key={activeModel.id} 
                  modelPath={activeModel.path} 
                  altText={activeModel.name} 
                />
              </div>
            )}
          </>
        ) : (
          /* Komunikat, gdy w danej kategorii nie ma jeszcze dodanych plików */
          <div style={{ padding: '100px 0', color: '#666' }}>
            <h3>Brak modeli w tej kategorii</h3>
            <p>Modele 3D dla kategorii {showroomData[activeCategory].title} zostaną wkrótce dodane.</p>
          </div>
        )}
        
      </div>
    </div>
  );
}