import React from 'react'

function EmployeeData({employee}) {
  return (
    <>
        <div className="employeeCard">
            <h2>{employee.name}</h2>
            <p>Age: {employee.age}</p>
            <p>Role: {employee.role}</p>
            <p>Company: {employee.company}</p>
            <p>Salary: ${employee.salary}</p>
            <p>Experience: {employee.experience} years</p>
            <p className={employee.isActive ? "status active" : "status inactive"}>
                Status: {employee.isActive ? "Active" : "Inactive"}
            </p>
        </div>
    </>
  )
}

export default EmployeeData