import React,{useContext} from 'react';
import { ContextHook } from './App';

const Politician  = () => {

    const { theme } = useContext(ContextHook);

    const textStyle ={
       backgroundColor: theme === "light" ? "white" : "black",
       color: theme === "light" ? "black" : "white"

    }

  return (
    <div>
        <h1 style={textStyle}>Politician</h1>
    </div>
  )
}

export default Politician;