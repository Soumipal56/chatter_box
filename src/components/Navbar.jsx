import React from 'react'
import { signOut } from "firebase/auth";
import { auth } from '../firebase';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { BsFillChatTextFill } from "react-icons/bs";

const Navbar = () => {
  const {currentUser} = useContext(AuthContext);
  return (
    <div className='navbar'>
        <span className='logo'>
           <BsFillChatTextFill style={{ fontSize: "24px", color: "white", cursor: "pointer" }}/>
           ChatterBox</span>
        <div className='user'>
            <img src={currentUser.photoURL} alt=""/>
            <span>{currentUser.displayName}</span>
            <button onClick={()=>signOut(auth)}>Logout</button>
        </div>
    </div>
  )
}

export default Navbar