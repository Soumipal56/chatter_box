import React from 'react'
import { IoMdVideocam } from "react-icons/io";
import { IoIosPersonAdd } from "react-icons/io";
import { TfiMoreAlt } from "react-icons/tfi";
import Messages from './Messages'
import Input from './Input'
import { useContext } from 'react';
import { ChatContext } from '../context/ChatContext';

const Chat = () => {
  const { data } = useContext(ChatContext);

  const handleVideoCall = () =>{
    console.log("Start video call with", data.user?.displayName);
  };

  const handleAddUser = () =>{
    console.log("Add user to chat with", data.user?.displayName);
  };

  const handleMoreOptions = () =>{
    console.log("Show more options for", data.user?.displayName);
  };

  return (
    <div className='chat'>
      <div className='chatInfo'>
        <span>{data.user?.displayName}</span>
        <div className='chatIcons'>
          <IoMdVideocam style={{ fontSize: "24px", color: "white", cursor: "pointer" }} onClick={handleVideoCall}/>
          <IoIosPersonAdd style={{ fontSize: "24px", color: "white", cursor: "pointer" }} onClick={handleAddUser}/>
          <TfiMoreAlt style={{ fontSize: "24px", color: "white", cursor: "pointer" }} onClick={handleMoreOptions}/>
        </div>
      </div>
        <Messages/>
        <Input/>
    </div>
  )
}

export default Chat