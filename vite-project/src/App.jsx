import { useState, useEffect } from "react";

export default function App() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState("");
  const [unit, setUnit] = useState("length");
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("history")) || [];
    setHistory(saved);
  }, []);

  const convert = () => {
    let res = "";
    const num = parseFloat(value);

    if (isNaN(num)) {
      res = "Introduce un número válido";
    } else {
      switch (unit) {
        case "length":
          res = `${num} metros = ${(num * 3.28084).toFixed(2)} pies`;
          break;
        case "temperature":
          res = `${num} °C = ${((num * 9) / 5 + 32).toFixed(2)} °F`;
          break;
        case "weight":
          res = `${num} kg = ${(num * 2.20462).toFixed(2)} libras`;
          break;
        default:
          res = "Selecciona una unidad";
      }
    }
    setResult(res);

    const newHistory = [res, ...history].slice(0, 5); // solo últimos 5
    setHistory(newHistory);
    localStorage.setItem("history", JSON.stringify(newHistory));
  };

  return (
    <main className="container">
      <h1>Conversor de Unidades</h1>

      <label>
        Valor:
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </label>

      <label>
        Tipo de conversión:
        <select value={unit} onChange={(e) => setUnit(e.target.value)}>
          <option value="length">Longitud (m ↔ ft)</option>
          <option value="temperature">Temperatura (°C ↔ °F)</option>
          <option value="weight">Peso (kg ↔ lb)</option>
        </select>
      </label>

      <button onClick={convert}>Convertir</button>

      <p><strong>Resultado:</strong> {result}</p>

      <h3>Historial</h3>
      <ul>
        {history.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </main>
  );
}
