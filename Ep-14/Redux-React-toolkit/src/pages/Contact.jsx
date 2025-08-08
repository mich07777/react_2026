import React from 'react'
import { useSelector } from 'react-redux';

const Contact = () => {
   const Actor = useSelector((state) => state.ActorInfo.Actor);
  return (
    <div>
            {
        Actor?.map((men, index) => {
          return (
            <div key={index}>
              <h1>{men.name}</h1>
            </div>
          )
        })
      }
    </div>
  )
}

export default Contact