import { Link, NavLink } from "react-router-dom";
import './Header.css'

const Header = () => {
    return (
        <div>
            <h2 className='text-5xl mb-4 font-bold'>React Router Website</h2>
            <nav>
                <NavLink className='mx-4 font-bold text-purple-700' to="/">Home</NavLink>
                <NavLink className='mx-4 font-bold text-purple-700' to="/about">About</NavLink>
                <NavLink className='mx-4 font-bold text-purple-700' to="/contact">Contact Us</NavLink>
                <NavLink className='mx-4 font-bold text-purple-700' to="/users">Users</NavLink>
                <NavLink className='mx-4 font-bold text-purple-700' to="/posts">Posts</NavLink>
            </nav>
        </div>
    );
};

export default Header;