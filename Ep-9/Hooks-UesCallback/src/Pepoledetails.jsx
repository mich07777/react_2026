import React, { useEffect, useState } from 'react'

const Pepoledetails = ({getItems}) => {
   const [items,setItems] = useState([]);

   useEffect(()=>{
    setItems(getItems(10));
    console.log("setting item");
    
   },[getItems])
  return (
    <div>
        {
            items.map((value,index) => {
              return  <p key={index}>{value}</p>
            })
        }
    </div>
  )
}

export default Pepoledetails