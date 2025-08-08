import React, { useState, useMemo, useEffect } from "react";

const App = () => {
  const [number, setNumber] = useState(0);
  const [dark, setDark] = useState(false);

  const doubleNumber = useMemo(() => {
    return slowFunction(number);
  }, [number]);

  const themStyles = useMemo(() => {
    return {
      background: dark ? "black" : "white",
      color: dark ? "white" : "black"
    }
  }, [dark]);

  useEffect(() => {
    console.log("Theme Changed");
    
  },[themStyles])

  return (
    <div>
      <input type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)} />
      <button onClick={(themStyles) => setDark((curr) => !curr)}>Toggle Button</button>
      <div style={themStyles}>{doubleNumber}</div>
    </div>
  )
}

export default App;

function slowFunction(num) {
  console.log("runing slow");
  for (let i = 0; i < 1000000000; i++) { }
  return num * 2;
}