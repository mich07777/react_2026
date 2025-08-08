import React from 'react'
import Button from './Button'
import withClickTracking from './WithClickTracking'

const App = () => {

  const ButtonwithTracking = withClickTracking(Button);
  return (
    <div>
      <ButtonwithTracking lable="Pay Now" trackingInfo={{amount:"2000",user:"Jack"}}/>
       <Button lable="Pay Now" trackingInfo={{amount:"2000",user:"Jack"}}/>
    </div>
  )
}

export default App