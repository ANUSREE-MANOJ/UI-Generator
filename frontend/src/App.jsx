import React, { useState } from "react";
import Button from "./components/Button";
import Card from "./components/Card";
import Navbar from "./components/Navbar";
import Modal from "./components/Modal";
import { addVersion, rollbackVersion } from "./utils/versionManager";

function App() {
  const [input, setInput] = useState("");
  const [code, setCode] = useState("");
  const [explanation, setExplanation] = useState("");
  const [history, setHistory] = useState([]);

  const generateUI = async () => {
    try {
      const res = await fetch("https://ui-generator-qgzf.onrender.com/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: input,
          previousCode: code
        })
      });

      const data = await res.json();

      console.log("API Response:", data);

      if (data.error) {
        alert(data.error);
        return;
      }

      setCode(data.code);
      setExplanation(data.explanation);
      setHistory(addVersion(history, data.code));
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  const rollback = () => {
    const updated = rollbackVersion(history);
    setHistory(updated);
    setCode(updated[updated.length - 1] || "");
  };

  // ✅ FIXED LIVE PREVIEW
  const renderPreview = () => {
    if (!code) return null;

    try {
      const Component = new Function(
        "React",
        "Button",
        "Card",
        "Navbar",
        "Modal",
        `return ${code}`
      );

      return Component(React, Button, Card, Navbar, Modal);
    } catch (err) {
      console.error("Preview error:", err);
      return <p>Error rendering preview</p>;
    }
  };

  return (
    <div className="container">
      <div className="left">
        <h2>AI UI Generator</h2>

        <textarea
          placeholder="Describe UI..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button className="btn" onClick={generateUI}>
          Generate
        </button>

        <button className="btn" onClick={rollback}>
          Rollback
        </button>

        <h3>Explanation</h3>
        <p>{explanation}</p>
      </div>

      <div className="right">
        <h3>Generated Code</h3>
        <textarea value={code} readOnly />

        <h3>Live Preview</h3>
        {renderPreview()}
      </div>
    </div>
  );
}

export default App;
