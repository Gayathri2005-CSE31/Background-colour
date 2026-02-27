import { useState } from "react";
import "./App.css";

function App() {
  const [bgColor, setBgColor] = useState("blue");

  const changeColor = () => {
    const colors = [
      "blue",
      "rose",
      "multigreen",
      "orange",
      "navy blue",
      "violet",
      "green"
    ];

    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setBgColor(randomColor);
  };

  return (
    <div className="wrapper" style={{ backgroundColor: bgColor }}>
      <div className="content">
        <h1>Background Color Changer</h1>
        <button onClick={changeColor}>Change Background</button>
      </div>
    </div>
  );
}

export default App;