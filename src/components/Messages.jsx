import React, { useEffect, useState } from 'react'
import Message from './Message'
import { useContext } from 'react';
import { ChatContext } from '../context/ChatContext';
import { onSnapshot } from 'firebase/firestore';
import { doc } from 'firebase/firestore';
import { db } from '../firebase';

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const { data } = useContext(ChatContext);

  useEffect(()=>{
    if (!data?.chatId) {
      setMessages([]);
      return;
    }

    const unSub = onSnapshot(doc(db,"chats", data.chatId), (doc) => {
      doc.exists() && setMessages(doc.data().messages);
    });

    return ()=>{
      unSub();
    };
  }, [data.chatId]);

  console.log(messages);

  if (!data?.chatId) {
    return <div className="messages" />;
  }

  return (
    <div className="messages">
       {messages.map((m) => (
        <Message message={m} key={m.id} />
      ))} 
    </div>
  );
};

export default Messages;