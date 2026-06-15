import { useState } from "react";
import "./ListaZamowien.css";

function ListaZamowien() {
  const [orders] = useState([
    {
      id: 1,
      klient: "Jan Kowalski",
      auto: "VW Polo",
      czesc: "Dyfuzor",
      jakosc: "Show",
      status: "W realizacji",
      cena: 620,
    },
    {
      id: 2,
      klient: "Anna Nowak",
      auto: "BMW E46",
      czesc: "Lotka",
      jakosc: "Premium",
      status: "Zakończone",
      cena: 390,
    },
    {
      id: 3,
      klient: "Piotr Wiśniewski",
      auto: "Audi A3",
      czesc: "Splitter",
      jakosc: "Standard",
      status: "Nowe",
      cena: 310,
    },
  ]);

  return (
    <div className="orders-container">
      <h1>Lista zamówień</h1>

      <table className="orders-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Klient</th>
            <th>Model auta</th>
            <th>Część</th>
            <th>Jakość</th>
            <th>Status</th>
            <th>Cena (zł)</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.klient}</td>
              <td>{o.auto}</td>
              <td>{o.czesc}</td>
              <td>{o.jakosc}</td>
              <td>
                <span className={`status ${o.status.toLowerCase()}`}>
                  {o.status}
                </span>
              </td>
              <td>{o.cena}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListaZamowien;
