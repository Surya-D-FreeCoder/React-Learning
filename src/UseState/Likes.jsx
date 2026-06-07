import React, {useState} from 'react'

function Likes() {
  const [likes, setLikes] = useState(0);

  const like = () => {
    setLikes(prev => prev+1);
  }

  const dislike = () => {
    if(likes > 0) {
      setLikes(prev => prev -1);
    }
  }

  const reset = () => {
    setLikes(0);
  }

  return (
    <div>
       <h1>Likes❤️ : {likes} </h1> 
       <button onClick={like}>Like</button>
       <button onClick={dislike}>Dislike</button>
       <button onClick={reset}>Reset</button>

       <h3>Status: {likes > 10 ? "Popular" : "Normal"}</h3>
    </div>
  )
}

export default Likes