import React from 'react'; import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
const Navbar = () => {
  const {currentUser,logout} = useAuth();
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/profile">Profile</Link>
      {currentUser
        ? <>
            <span>{currentUser.email}</span>
            <button onClick={logout}>Logout</button>
          </>
        : <Link to="/login">Login</Link>
      }
    </nav>);
};
export default Navbar;
