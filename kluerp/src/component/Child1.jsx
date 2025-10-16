import React from 'react'
import Child2 from './Child2.jsx'

const Child1 = (props) => {
  return (
    <div>
      <Child2 {... props} /> 
      
    </div>
  )
}

export default Child1
