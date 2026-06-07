import React, { useState } from 'react'

function AddFruits() {

    const[fruit, setFruit] = useState("")

    const [fruits, setFruits] = useState([])

 
    const handleFruitAdd = () => { 
        if( fruit.trim() != ""){
            setFruits([...fruits, fruit.trim()]);
            setFruit("");
        } else {
            console.log("Please enter a fruit name");
        }
    } 

    const storeFruit = (e) => {
        setFruit(e.target.value);
    }
 
  return (
    <div>
        <p>Enter Fruit Name: </p>
        <input type="text" value = {fruit} onChange = {storeFruit}/>
        <button onClick = {handleFruitAdd}>Add Fruit</button>
        <h1>Fruits List</h1>
        <ul>
            {fruits.map((fr, index) => 
                <li key = {index}>{fr}</li>
    )}
        </ul>
    </div>
  )
}

export default AddFruits