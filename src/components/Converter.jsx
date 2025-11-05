import { useState } from "react";

function Converter() {
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState(null);

  const handleConvert = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/convert?amount=${amount}`);
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error("Conversion error:", err);
    }
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "20px", borderRadius: "10px", width: "250px" }}>
      <h2>💱 Currency Converter</h2>
      <input
        type="number"
        placeholder="Amount in INR"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ padding: "8px", width: "80%", marginBottom: "10px" }}
      />
      <br />
      <button onClick={handleConvert} style={{ padding: "8px 12px" }}>
        Convert
      </button>
      {result && (
        <div style={{ marginTop: "10px" }}>
          <p>USD: {result.converted?.USD}</p>
          <p>EUR: {result.converted?.EUR}</p>
        </div>
      )}
    </div>
  );
}

export default Converter;
