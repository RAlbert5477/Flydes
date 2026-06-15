import './BrandsButtons.css'

function BrandsButtons ({ onSelectBrand }) {
  const brands = ["Honda", "Toyota", "BMW", "Audi", "Mercedes", "Volkswagen"];

  return (
    <div className='buttons-container'>
      {brands.map((brand) => (
        <button 
          key={brand}
          onClick={() => onSelectBrand(brand)}
          className='brand-button' 
        >
          <img src={`/logo/${brand}.png`} />
          <p>{brand}</p>
          
        </button>
      ))}
    </div>
  );
};

export default BrandsButtons