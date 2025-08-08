import React from 'react';
import { Link,useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();

  const handleClick = () =>{
    //api call

    navigate("/users");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">MyApp</Link>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        {/* <Link to="/users">Users</Link> */}
        <li onClick={handleClick}>Users</li>
      </div>
    </nav>
  );
};

export default Navbar;
