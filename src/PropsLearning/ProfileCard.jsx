import React from 'react'
import '../App.css'

export default function ProfileCard({name, role, image}) {
  return (
    <div className='profile-card'>
        <h2 style={{ color: 'blue' }}>Profile Card</h2>
        <img src = {image} alt = {name}></img>
        <h3>{name}</h3>
        <p>{role}</p>
    </div>
  )
}

// 