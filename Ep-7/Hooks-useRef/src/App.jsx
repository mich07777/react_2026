import React, { useState,useRef,useEffect } from 'react';


function App() {
  const [input, setinput] = useState("");

  const inputRef = useRef();

  console.log("Getting Render");

  useEffect(()=>{
    inputRef.current = input;
  },[input])

  const display =() => {
    console.log(inputRef.current);
    // inputRef.current.focus();
  }
  

  return (
    <>
     <h1>Input</h1>
     <input  
     ref={inputRef}
     type="text"
     value={input}
     onChange={(event) => setinput(event.target.value)}/>

     <p>My name is {input}</p>
     <p>My name is {inputRef.current}</p>
     <button onClick={display}>Show Input</button>
    </>
  )
}

export default App
