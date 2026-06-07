import React from 'react'
import {useState} from 'react'

function HideShow() {

    const [visible, setVisible] = useState(false);


    const toggleFunction = ()=> {
        setVisible(prev => !prev);
    }


  return (
    <div>
        {(!visible)&&<h1>Hide Show</h1>}
        <button onClick = {toggleFunction}>{(visible)? "Show" : "Hide"}</button>     
    </div>
  )
}

export default HideShow