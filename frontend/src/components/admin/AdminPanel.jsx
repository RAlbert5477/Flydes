import { useState } from "react";
import "./AdminPanel.css";

function AdminPanel() {
  const [parts, setParts] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quality, setQuality] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name  || !price || !quality) {
      alert("Wszystkie pola są wymagane!");
      return;
    }

    const newPart = {
      id: Date.now(),
      name,
      description,
      price: parseFloat(price).toFixed(2),
      quality,
      
    };

    setParts([...parts, newPart]);
    setName("");
    setDescription("");
    setPrice("");
    setQuality("");
  };


  const handleDelete = (id) => {
    setParts(parts.filter((part) => part.id !== id));
  };

  return (
    <div className="admin-container">
      <h1>Dodaj część do bazy</h1>

      {/* Formularz */}
      <form className="admin-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nazwa części"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select value={quality} onChange={(e) => setQuality(e.target.value)}>
          <option value="">-- Wybierz jakość wydruku --</option>
          <option value="standard">Standard</option>
          <option value="premium">Premium</option>
          <option value="show">Show (najwyższa jakość)</option>
        </select>
        <textarea
          placeholder="Opis części"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="number"
          placeholder="Cena (zł)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      
        <button type="submit">Dodaj</button>
      </form>

      {/* Lista części */}
      <h2>Lista części</h2>
      {parts.length === 0 ? (
        <p className="empty">Brak dodanych części.</p>
      ) : (
        <table className="parts-table">
          <thead>
            <tr>
              <th>Nazwa</th>
              <th>Jakość</th>
              <th>Opis</th>
              <th>Cena</th>
              <th>Akcje</th>
            </tr>
          </thead>
          <tbody>
            {parts.map((part) => (
              <tr key={part.id}>
                <td>{part.name}</td>
                <td>{part.quality} </td>
                <td>{part.description}</td>
                <td>{part.price} zł</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(part.id)}
                  >
                    Usuń
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminPanel;
