import React from 'react'

const UserDetails = (props) => {
    return (
        <div>
            <div>{props.Name}</div>
            <div>{props.PhoneNumber}</div>
            <div>{props.Email}</div>
            <div>{props.Age}</div>
        </div>

    )
}

export default UserDetails