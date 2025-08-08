import React from 'react'
import { useSelector } from 'react-redux'
import { Outlet,Navigate } from 'react-router-dom';

const Private = () => {
    const user =useSelector((state) =>state.userInfo.users);

    if(!user){
        return<Navigate to="/login"/>
    }

    return<Outlet />

}

export default Private;