import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './navbar.css';
import { useSelector,useDispatch } from 'react-redux';
import { removeUser } from '../slice/userSlice';

const Navbar = () => {
    const user = useSelector((state) => state.userInfo.users);
    const dispatch =useDispatch();
    const navigate =useNavigate();

    const logout = () =>{
        dispatch(removeUser());
        navigate("/")
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">MyApp</div>
            <ul className="navbar-links">
                {!user && (
                    <Link to="/login"><li>login</li></Link>
                )}
                {user && (
                    <>
                        <Link to="/setting">Setting</Link>
                        <li onClick={logout}>Logout</li>
                    </>
                )}

            </ul>
        </nav>
    );
};

export default Navbar;
