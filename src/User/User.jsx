import React from 'react';
import { Link } from 'react-router-dom';

const User = ({user}) => {
    const {id, name, email, phone} = user;
    const userStyle = {
        border: '2px solid tomato',
        padding: '20px',
        borderRadius: '20px'
    }
    return (
        <div style={userStyle}>
            <h2 className='font-bold'>{name}</h2>
            <p>Email: {email}</p>
            <p>Phone: {phone}</p>
            <Link to={`/user/${id}`}><button>Show Details</button></Link>   
            {/* <Link to={`/user/${id}`}>Click Me</Link>    */}
        </div>
    );
};

export default User;