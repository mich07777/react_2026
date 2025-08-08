import React,{useState,createContext} from 'react'
import Pepole from './Pepole';

export const ContextHook = createContext();

const App = () => {
 const [theme,setTheme] = useState("light");

 const themStyle = () => {
  setTheme((curr) => curr === "light" ? "dark" : "light"); 
  console.log("hai");
  
 }
  return (
    <ContextHook.Provider value={{
      theme:theme,
    }}>
      <button onClick={themStyle}>Toggle Theme</button>
      <h1>App</h1>
      <div><Pepole /></div>
    </ContextHook.Provider>
  )
}

export default App