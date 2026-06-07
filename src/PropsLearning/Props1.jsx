import React from 'react'
import '../App.css'

export default function Props1({title, description}) {
  return (
    <div className='props1'>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}


// This is the first component in the Props learning series. We will be learning about props in this component. just a simple component that takes in props and displays them.

// This sis by props Destructuring. We can also use props without destructuring. We can also use props with class components. We will be learning about all of these in the Props learning series.