import React from 'react'
import {useState} from 'react'

function Counter() {

    const [count, setCount] = useState(0);
    
    function increment() {
        setCount(count+1);
    }

    function decrement() {
        setCount(count-1);
    }

    function reset() {
        setCount(0);
    }
  
    return (
    <>
        <h1>Counter</h1>

        <h2>Count : {count}</h2>

        <button onClick={increment}>Add</button>
        <button onClick={decrement}>Sub</button>
        <button onClick={reset}>Reset</button>
    </>
  )
}

export default Counter