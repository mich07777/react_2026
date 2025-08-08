import React from 'react'

const StudentView = ({studentName,studentName_id,section,grade}) => {
  return (
    <div>
        <div>{studentName}</div>
        <div>{studentName_id}</div>
        <div>{section}</div>
        <div>{grade}</div>
    </div>
  )
}

export default StudentView