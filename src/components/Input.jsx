import React from 'react'
import { MdOutlineAttachFile } from "react-icons/md";
import { RiImageAddFill } from "react-icons/ri";
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ChatContext } from '../context/ChatContext';
import { arrayUnion, doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useState } from 'react';
import { v4 as uuid } from 'uuid';
import { Timestamp } from 'firebase/firestore';

const Input = () => {
  const [text, setText] = useState("");
  const [img, setImg] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(false);

  const {currentUser} = useContext(AuthContext);
  const {data} = useContext(ChatContext);

  const handleSend = async ()=>{
    setLoading(true);
    setErr(false);

    try{
    let photoURL = "";

    // Avoid sending empty messages
    if (!text.trim() && !img) {
      setLoading(false);
      return;
    }

    if(img){
      const data = new FormData();
      data.append("file", img);
      data.append("upload_preset", "chatterbox");
      data.append("cloud_name", "dtomby5tr");
      
      const res = await fetch("https://api.cloudinary.com/v1_1/dtomby5tr/image/upload", {
        method: "POST",
        body: data,
      });

      const uploadedImageURL = await res.json();
      console.log("Cloudinary response:", uploadedImageURL);
      photoURL = uploadedImageURL.secure_url;
    }

     await updateDoc(doc(db, "chats", data.chatId), {
       messages: arrayUnion({
        id: uuid(),
        text,
        senderId: currentUser.uid,
        date: Timestamp.now(),
        img: photoURL,
      }),
     });

     await updateDoc(doc(db, "userChats", currentUser.uid), {
       [data.chatId + ".lastMessage"]: {
         text,
       },
       [data.chatId + ".date"]: serverTimestamp(),
     });

      await updateDoc(doc(db, "userChats", data.user.uid), {
       [data.chatId + ".lastMessage"]: {
         text,
       },
       [data.chatId + ".date"]: serverTimestamp(),
     });

     setText("");
     setImg(null);
  
    }catch(err){
      console.log("Message send failed", err);
      setErr(true);
    }finally{
      setLoading(false);
    }
  };

  return (
    <div className='input'>
      <input type="text" placeholder='Type something...' onChange={e=>setText(e.target.value)} value={text}/>
      <div className='send'>
         <MdOutlineAttachFile style={{ fontSize: "24px", cursor: "pointer" }} />
        <input type="file" style={{ display: "none" }} id="file" onChange={e=>setImg(e.target.files[0])} />
        <label htmlFor="file">
         <RiImageAddFill style={{ fontSize: "24px", cursor: "pointer" }} />
        </label>
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  )
}

export default Input;