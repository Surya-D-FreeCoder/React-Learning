import React, { useState } from 'react'

function DeleteFruits() {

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

    const handleDelete = (index) => {
        setFruits(fruits.filter((_,i) => i !== index)) 
    }
 
  return (
    <div>
        <p>Enter Fruit Name: </p>
        <input type="text" value = {fruit} onChange = {storeFruit}/>
        <button onClick = {handleFruitAdd}>Add Fruit</button>
        <h1>Fruits List</h1>
        <ol>
            {fruits.map((fr, index) => 
                <li key = {index}>{fr}
                    <button onClick = {() => handleDelete(index)}>Delete</button>
                </li>
    )}
        </ol>
    </div>
  )
}

export default DeleteFruits