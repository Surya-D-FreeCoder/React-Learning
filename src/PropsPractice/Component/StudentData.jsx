// TASK - 1

// Learning about props in React, we can create a component called StudentData that will receive data as props and display it. Here's an example of how you can implement this:

// .../ stands for  if we use it means we can copy entire data and we can use it in another file its name is

import React from "react";

function StudentData({ name, age, image, isActive, Testing }) {
  return (
    <div
      style={{
        border: "1px solid black",
        padding: "10px",
        margin: "10px",
        backgroundColor: "#e9cfcf",
        width: "200px",
        textAlign: "center",
        display: "inline-block",
      }}
    >
      <h2>{name}</h2>
      <p>{age}</p>
      <img src={image} alt={name} />
      <p style={{ color: isActive ? "green" : "red" }}>
        {isActive ? "Online" : "Offline"}
      </p>
      <button onClick={() => Testing(name)}>Click</button>
    </div>
  );
}

export default StudentData;
