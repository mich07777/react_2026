import React from 'react'
import StudentView from "./StudentView";

const StudentsDetails = () => {

    const StudentDetails = {
        studentName: "Vivin",
        studentName_id: 9916004234,
        section: "A",
        grade: "S"
    }

    return (
        <div><StudentView {...StudentDetails}/></div>
    )
}

export default StudentsDetails