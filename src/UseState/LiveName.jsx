import React, {useState} from 'react'

function LiveName() {

    const [name, setName] = useState("")

  return (
    <div>
        <p>Enter Your Name: </p>
        <input type="text" onChange={(e) => setName(e.target.value)}/> <br /><br /><br />

        <h1>Hello {name}</h1>
    </div>
  )
}

export default LiveName