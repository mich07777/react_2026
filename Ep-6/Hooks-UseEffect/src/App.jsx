import React,{ useState,useEffect } from 'react'

function App() {

  const [UserDetails,SetUserDetails] =useState(100);
  const [UserDetails2,SetUserDetail2] =useState(1000);
  
  // syntax
  // useEffect(()=>{},[])
  useEffect(()=>{
    SetUserDetails(200)
    console.log("from useeffcet");

    return ()=>{
      SetUserDetails(null);
      console.log("memory cleaned");
    }
    
  },[UserDetails,UserDetails2]);

  console.log("UserDetails", UserDetails);

  return (
    <>
      <h1>{UserDetails}</h1>
      <button onClick={()=>SetUserDetails((curr) => curr+1)}>Add</button>
      {/* <button onClick={()=>SetUserDetails((curr) =>{return curr+1})}>Add</button> */}
       <h1>{UserDetails2}</h1>
      <button onClick={()=>SetUserDetail2((curr) => curr+1)}>Add</button>
    </>
  )
}

export default App
