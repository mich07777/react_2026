import React from 'react'

const EmployeeSalaryDeatails = ({ Manager, TeamLeader, Senior_SoftwareDeveloper, Juinor_SofwareDeveloper }) => {
    return (
        <div>
            <div>{Manager}</div>
            <div>{TeamLeader}</div>
            <div>{Senior_SoftwareDeveloper}</div>
            <div>{Juinor_SofwareDeveloper}</div>
        </div>

    )
}

export default EmployeeSalaryDeatails