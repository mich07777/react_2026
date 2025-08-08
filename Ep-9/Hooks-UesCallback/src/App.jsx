import React, { useState, useMemo, useEffect, useCallback } from "react";
import Pepoledetails from './Pepoledetails'

const App = () => {
  const [number, setNumber] = useState(0);
  const [dark, setDark] = useState(false);

 const getItems = useCallback((incrementor) =>{
  return [
    number + incrementor +1, 
    number + incrementor +2, 
    number + incrementor +3]
 },[number])

  const themStyles = {
      background: dark ? "black" : "white",
      color: dark ? "white" : "black"
  }

  return (
    <div style={themStyles}>
      <input 
        type="number"
        value={number}
        onChange={(e) => setNumber(parseInt(e.target.value))} />
      <button onClick={() => setDark((curr) => !curr)}>Toggle Button</button>
      <Pepoledetails getItems={getItems}/>
    </div>
  )
}

export default App;
