import React, { useState } from 'react'


function App() {
  const [count, setCount] = useState(0);

  const handClick = () => {
    setCount((CurrentValue) => {
      return CurrentValue +1;
    })
  }

  return (
    <>
     <div>{count}</div>
     <button onClick={handClick}>Add</button>
    </>
  )
}

export default App
