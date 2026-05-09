import "./App.css";
import { useRef, useEffect, useState } from "react";
import Dimg from "./Dimg";

function App() {
  const [Total, setTotal] = useState(0);
  const [Result, setResult] = useState([]);
  const [Rolls, setRolls] = useState(1);
  const [Selected, setSelected] = useState(0);
  function Roll() {
    if (Selected == 0) {
      alert("Please select a dice.");
      return;
    }
    var tempTotal = 0;
    setTotal(0);
    var tempResult = [];
    for (var i = 0; i < Rolls; i++) {
      var j = Math.ceil(Math.random() * Selected);
      tempResult.push(j)
      tempTotal += j;
    }
    setTotal(tempTotal);
    console.log(Total)
    setResult(tempResult)
  }
  return (
    <div className="App">
      <header className="App-header">
        <h1>RollAgain</h1>
        <h2>A DnD dice roller</h2>
      </header>

      <main>
        <div
          className="dice-grid"
          ref={(gridRef) => (window._diceGridRef = gridRef)}
          tabIndex={0}
        >
          <Dimg text="D4" img="/d4.png" onClick={() => setSelected(4)} />
          <Dimg
            text="D6"
            img="/perspective-dice-six.png"
            onClick={() => setSelected(6)}
          />
          <Dimg
            text="D8"
            img="/dice-eight-faces-eight.png"
            onClick={() => setSelected(8)}
          />
          <Dimg text="D10" img="/d10.png" onClick={() => setSelected(10)} />
          <Dimg text="D12" img="/d12.png" onClick={() => setSelected(12)} />
          <Dimg
            text="D20"
            img="/dice-twenty-faces-twenty.png"
            onClick={() => setSelected(20)}
          />
        </div>
      </main>
      <div id="result">
        <input
          type="number"
          min={1}
          onChange={(event) => setRolls(event.target.value)}
        ></input>
        <button className="roll-btn" onClick={Roll}>
          Roll
        </button>
        <h2>Result(s): {Result.join(",")}</h2>
        <h2>Total:{Total}</h2>
      </div>
    </div>
  );
}

export default App;
