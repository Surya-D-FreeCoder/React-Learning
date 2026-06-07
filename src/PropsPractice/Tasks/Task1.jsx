import React from "react";
import StudentData from "../Component/StudentData";
import heroimage from "../../assets/hero.png";
import reactlogo from "../../assets/react.svg";
import vitelogo from "../../assets/vite.svg";
import StudentDatas from "../Data/Studentdata";

function Task1() {
  const testing = (name) => {
    alert("Task Completed! " + name);
  };

  const Students = StudentDatas.map((Student) => {
    return (
      <StudentData
        key={Student.id}
        name={Student.name}
        age={Student.age}
        image={Student.image}
        isActive={Student.isActive}
        Testing={testing}
      />
    );
  });

  return (
    <div>
      <h1>Student Data</h1>
      {Students}
    </div>
  );
}

export default Task1;
