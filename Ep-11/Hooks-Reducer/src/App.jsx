import React, {useState,useReducer} from 'react';

const ACTIONS = {
  INCREMENT:"increment",
  DECRMENT:"decrement"
}

function reducerFn(state,action) {
  switch (action.type) {
    case ACTIONS.INCREMENT:
      return {count:state.count +1};
    case ACTIONS.DECRMENT:
      return {count:state.count -1};
    default:
      return state;
  }
}

const App = () => {
  const [state,dispatch] = useReducer(reducerFn,{count:1})
  const [count,setMumber] =useState(1);

  const increment = () =>{
    // setMumber((curr) => curr +1);
    dispatch({type: ACTIONS.INCREMENT })
  }

  const decrement = () => {
    //  setMumber((curr) => curr -1);
     dispatch({type: ACTIONS.DECRMENT })
  }

  // console.log(state);
  

  return (
    <div style={{display:"flex",alignItems:"center"}}>
      <button  onClick={decrement}>-</button>
      <h1>{state.count}</h1>
      <button  onClick={increment}>+</button>
    </div>
  )
}

export default App