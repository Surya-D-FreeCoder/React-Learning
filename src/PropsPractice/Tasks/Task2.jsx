import React from 'react'
import Employees from '../Data/Employee'
import EmployeeData from '../Component/EmployeeData'

function Task2() {
    const employee = Employees.filter( (e) => e.salary >= 50000 && e.isActive === true ).sort((a,b) => b.experience - a.experience ).slice(0,3 ).map((e) => {
        return(<EmployeeData key = {e.id} employee = {e}/>)
    })
  return (
    <>
        <h1>Employee Data</h1>
        <div className='employeeContainer'>
            {employee}
        </div>
    </>
  )
}

export default Task2