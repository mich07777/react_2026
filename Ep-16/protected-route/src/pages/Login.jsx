import React from 'react'
import { useDispatch } from 'react-redux'
import { setUser } from '../slice/userSlice'
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const dispatch =useDispatch();
    const navigate = useNavigate();

    const login =() =>{
        dispatch(
            setUser({
                name:"Michael",
                email:"abishekrosario@gmail.com",
            })
        );
        navigate("/");
    };
    
  return (
    <div>
        <h1>
            login
        </h1>
        <button onClick={login}>login</button>
    </div>
  )
}

export default Login